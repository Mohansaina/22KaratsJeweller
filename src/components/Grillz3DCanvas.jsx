'use client';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TOP_TEETH } from '../data/grillz';

function createKeyedAlphaTexture(image) {
  const canvas = document.createElement('canvas');
  const w = image.width || 512;
  const h = image.height || 300;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.drawImage(image, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const maxC = Math.max(r, g, b);
    // Only key out pure-black studio background (<= 16), keeping dark metallic reflections 100% opaque
    let alpha = 255;
    if (maxC <= 8) {
      alpha = 0;
    } else if (maxC < 20) {
      alpha = Math.round(((maxC - 8) / 12) * 255);
    }
    data[i] = alpha;
    data[i + 1] = alpha;
    data[i + 2] = alpha;
    data[i + 3] = 255;
  }

  ctx.putImageData(imgData, 0, 0);
  const alphaTex = new THREE.CanvasTexture(canvas);
  alphaTex.needsUpdate = true;
  return alphaTex;
}

function getMetalTintColor(metalId) {
  if (metalId.includes('white')) return new THREE.Color(0xf4f6fa);
  if (metalId.includes('rose')) return new THREE.Color(0xf0b29c);
  if (metalId.startsWith('22ct')) return new THREE.Color(0xffcf54);
  if (metalId.startsWith('18ct')) return new THREE.Color(0xffffff);
  if (metalId.startsWith('14ct')) return new THREE.Color(0xf7dc96);
  return new THREE.Color(0xe8d4a2);
}

// Symmetric, centered U-coordinates matching grillzsets/set-01..49
const SYMMETRIC_TOOTH_U = {
  'T-R3': [0.06, 0.18],
  'T-R2': [0.18, 0.31],
  'T-R1': [0.31, 0.50],
  'T-L1': [0.50, 0.69],
  'T-L2': [0.69, 0.82],
  'T-L3': [0.82, 0.94],
};

export default function Grillz3DCanvas({
  activeSetImage = '/grillzsets/set-01.png',
  selectedTeeth,
  metalId,
  styleId,
  stoneId,
  autoRotate = false,
  resetSignal = 0,
  onToggleTooth,
  onHoverTooth,
}) {
  const containerRef = useRef(null);
  const sceneDataRef = useRef({
    archMesh: null,
    archMat: null,
    toothZones: new Map(),
    controls: null,
    camera: null,
    textureLoader: null,
    currentTexture: null,
    currentAlpha: null,
    transitionStart: 0,
  });

  const callbacksRef = useRef({ onToggleTooth, onHoverTooth, selectedTeeth });
  callbacksRef.current = { onToggleTooth, onHoverTooth, selectedTeeth };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.05, 4.7);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const archGroup = new THREE.Group();
    scene.add(archGroup);

    const radius = 2.4;
    const totalSpan = Math.PI * 0.54; // arc length = 4.07
    const archHeight = 2.45; // 4.07 / 2.45 = 1.66 (exact aspect ratio of grillz images)
    const thetaStart = -totalSpan / 2;

    // Single seamless curved 3D arch mesh (zero slice seams)
    const archGeo = new THREE.CylinderGeometry(
      radius,
      radius * 0.97,
      archHeight,
      64,
      1,
      true,
      thetaStart,
      totalSpan
    );

    const archMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
      transparent: true,
      alphaTest: 0.04,
      toneMapped: false,
    });

    const archMesh = new THREE.Mesh(archGeo, archMat);
    archMesh.position.set(0, 0, -radius * 0.84);
    archGroup.add(archMesh);

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(activeSetImage, (loadedTex) => {
      loadedTex.anisotropy = maxAniso;
      loadedTex.minFilter = THREE.LinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.generateMipmaps = false;
      const alphaTex = createKeyedAlphaTexture(loadedTex.image);
      archMat.map = loadedTex;
      archMat.alphaMap = alphaTex;
      archMat.needsUpdate = true;
      sceneDataRef.current.currentAlpha = alphaTex;
    });
    texture.colorSpace = THREE.SRGBColorSpace;

    // Accurate symmetric tooth hit-zones slightly in front of the arch
    const toothZones = new Map();
    const interactiveMeshes = [];
    const top6 = TOP_TEETH.filter((t) => SYMMETRIC_TOOTH_U[t.id]);

    top6.forEach((tooth) => {
      const [u0, u1] = SYMMETRIC_TOOTH_U[tooth.id];
      const zStart = thetaStart + u0 * totalSpan;
      const zLen = (u1 - u0) * totalSpan;

      const zoneGeo = new THREE.CylinderGeometry(
        radius + 0.015,
        radius * 0.96 + 0.015,
        archHeight * 0.66,
        12,
        1,
        true,
        zStart,
        zLen
      );
      const zoneMat = new THREE.MeshBasicMaterial({
        color: 0x050507,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const zoneMesh = new THREE.Mesh(zoneGeo, zoneMat);
      zoneMesh.position.set(0, 0.04, -radius * 0.84);
      zoneMesh.userData = { toothId: tooth.id };

      // Optional Iced-Out diamond accents per tooth
      const diamondGroup = new THREE.Group();
      const gemGeo = new THREE.OctahedronGeometry(0.036, 0);
      const gemMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xdde8f8,
        emissiveIntensity: 0.5,
        roughness: 0.05,
        metalness: 0.2,
      });
      const midTheta = zStart + zLen / 2;
      [-0.12, 0.12].forEach((dy) => {
        const gem = new THREE.Mesh(gemGeo, gemMat);
        gem.position.set(
          Math.sin(midTheta) * (radius + 0.03),
          dy,
          Math.cos(midTheta) * (radius + 0.03)
        );
        diamondGroup.add(gem);
      });
      diamondGroup.visible = false;
      zoneMesh.add(diamondGroup);

      archGroup.add(zoneMesh);
      interactiveMeshes.push(zoneMesh);
      toothZones.set(tooth.id, { zoneMesh, zoneMat, diamondGroup });
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 7.5;
    controls.minPolarAngle = Math.PI * 0.34;
    controls.maxPolarAngle = Math.PI * 0.66;
    controls.minAzimuthAngle = -Math.PI * 0.35;
    controls.maxAzimuthAngle = Math.PI * 0.35;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.9;

    sceneDataRef.current = {
      archMesh,
      archMat,
      toothZones,
      controls,
      camera,
      textureLoader,
      maxAniso,
      currentTexture: texture,
      currentAlpha: null,
      transitionStart: 0,
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let hoveredId = null;

    const getHitTooth = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      return hits.length > 0 ? hits[0].object.userData.toothId : null;
    };

    const updateHoverVisuals = (hitId) => {
      hoveredId = hitId;
      const latestSelected = callbacksRef.current.selectedTeeth || [];
      toothZones.forEach(({ zoneMat }, tid) => {
        const isSel = latestSelected.includes(tid);
        if (tid === hitId) {
          zoneMat.color.setHex(0xe4d9b1);
          zoneMat.opacity = 0.16;
        } else if (!isSel) {
          zoneMat.color.setHex(0x040406);
          zoneMat.opacity = 0.72;
        } else {
          zoneMat.opacity = 0;
        }
      });
    };

    const handlePointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist < 6) {
        const hitId = getHitTooth(e.clientX, e.clientY);
        if (hitId && callbacksRef.current.onToggleTooth) {
          callbacksRef.current.onToggleTooth(hitId);
        }
      }
    };

    const handlePointerMove = (e) => {
      const hitId = getHitTooth(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
      if (hitId !== hoveredId) {
        updateHoverVisuals(hitId);
      }
      if (callbacksRef.current.onHoverTooth) {
        callbacksRef.current.onHoverTooth(hitId);
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const tStart = sceneDataRef.current.transitionStart;
      if (tStart > 0) {
        const elapsed = performance.now() - tStart;
        const duration = 380;
        const progress = Math.min(1, elapsed / duration);
        const ease = 1 - Math.pow(1 - progress, 3);
        const s = 0.82 + 0.18 * ease;
        archGroup.scale.set(s, s, s);
        archGroup.rotation.y = (1 - ease) * 0.35;
        if (progress >= 1) {
          sceneDataRef.current.transitionStart = 0;
          archGroup.scale.set(1, 1, 1);
          archGroup.rotation.y = 0;
        }
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      controls.dispose();
      if (sceneDataRef.current.currentTexture) sceneDataRef.current.currentTexture.dispose();
      if (sceneDataRef.current.currentAlpha) sceneDataRef.current.currentAlpha.dispose();
      renderer.dispose();
    };
  }, []);

  // Swap 3D arch texture whenever user clicks a different set
  useEffect(() => {
    const { archMat, textureLoader, maxAniso, currentTexture, currentAlpha } = sceneDataRef.current;
    if (!textureLoader || !archMat) return;

    const nextTex = textureLoader.load(activeSetImage, (loadedTex) => {
      loadedTex.anisotropy = maxAniso || 8;
      loadedTex.minFilter = THREE.LinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.generateMipmaps = false;
      const alphaTex = createKeyedAlphaTexture(loadedTex.image);
      archMat.map = nextTex;
      archMat.alphaMap = alphaTex;
      archMat.needsUpdate = true;
      sceneDataRef.current.transitionStart = performance.now();
      if (currentTexture && currentTexture !== nextTex) currentTexture.dispose();
      if (currentAlpha && currentAlpha !== alphaTex) currentAlpha.dispose();
      sceneDataRef.current.currentTexture = nextTex;
      sceneDataRef.current.currentAlpha = alphaTex;
    });
    nextTex.colorSpace = THREE.SRGBColorSpace;
  }, [activeSetImage]);

  useEffect(() => {
    const { archMat, toothZones, controls } = sceneDataRef.current;
    if (!archMat) return;

    const tint = getMetalTintColor(metalId);
    const isIced = styleId === 'iced-out' || (stoneId && stoneId !== 'none');

    archMat.color.copy(tint);

    toothZones.forEach(({ zoneMat, diamondGroup }, toothId) => {
      const isSelected = selectedTeeth.includes(toothId);
      if (isSelected) {
        zoneMat.opacity = 0;
      } else {
        zoneMat.color.setHex(0x040406);
        zoneMat.opacity = 0.72;
      }
      if (diamondGroup) {
        diamondGroup.visible = isSelected && isIced;
      }
    });

    if (controls) {
      controls.autoRotate = autoRotate;
    }
  }, [selectedTeeth, metalId, styleId, stoneId, autoRotate]);

  useEffect(() => {
    if (resetSignal === 0) return;
    const { camera, controls } = sceneDataRef.current;
    if (camera && controls) {
      camera.position.set(0, 0.05, 4.7);
      controls.target.set(0, 0, 0);
      controls.update();
    }
  }, [resetSignal]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        minHeight: '340px',
        touchAction: 'none',
      }}
    />
  );
}
