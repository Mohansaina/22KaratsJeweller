'use client';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TOP_TEETH, BOTTOM_TEETH } from '../data/grillz';

function getMetalHex(metalId) {
  if (metalId.includes('white')) return 0xebeff5;
  if (metalId.includes('rose')) return 0xe3a088;
  if (metalId.startsWith('22ct')) return 0xf2c249;
  if (metalId.startsWith('18ct')) return 0xead18f;
  if (metalId.startsWith('14ct')) return 0xe4c67a;
  return 0xd9be7e; // 9ct
}

function getFinishRoughness(finishId) {
  if (finishId === 'brushed-matte') return 0.28;
  if (finishId === 'hammered') return 0.19;
  return 0.055; // high-polish
}

function createStudioEnvTexture(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x050507);

  // Studio softbox panels for liquid-gold mirror reflections
  const panelGeo = new THREE.PlaneGeometry(10, 4);
  const brightMat = new THREE.MeshBasicMaterial({ color: 0xfff9eb, side: THREE.DoubleSide });
  const warmMat = new THREE.MeshBasicMaterial({ color: 0xffe6b3, side: THREE.DoubleSide });
  const coolMat = new THREE.MeshBasicMaterial({ color: 0xdbe6f5, side: THREE.DoubleSide });

  const topPanel = new THREE.Mesh(panelGeo, brightMat);
  topPanel.position.set(0, 7, 3);
  topPanel.rotation.x = Math.PI / 2.6;
  envScene.add(topPanel);

  const leftPanel = new THREE.Mesh(new THREE.PlaneGeometry(5, 8), warmMat);
  leftPanel.position.set(-7, 2, 4);
  leftPanel.rotation.y = Math.PI / 3;
  envScene.add(leftPanel);

  const rightPanel = new THREE.Mesh(new THREE.PlaneGeometry(5, 8), coolMat);
  rightPanel.position.set(7, 2, 4);
  rightPanel.rotation.y = -Math.PI / 3;
  envScene.add(rightPanel);

  const backRim = new THREE.Mesh(new THREE.PlaneGeometry(12, 3), brightMat);
  backRim.position.set(0, 4, -6);
  envScene.add(backRim);

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return rt.texture;
}

function createToothCrownGeometry(type, arch) {
  const shape = new THREE.Shape();
  let w = 0.44;
  let h = 0.62;

  if (type === 'central') {
    w = 0.56;
    h = 0.72;
  } else if (type === 'incisor') {
    w = 0.43;
    h = 0.62;
  } else if (type === 'canine') {
    w = 0.42;
    h = 0.74;
  } else if (type === 'premolar') {
    w = 0.4;
    h = 0.56;
  } else if (type === 'molar') {
    w = 0.42;
    h = 0.52;
  }

  const hw = w / 2;
  const hh = h / 2;

  if (arch === 'top') {
    // Rounded gum-line dome at top, slight curve at biting edge
    const tipDrop = type === 'canine' ? 0.08 : 0.01;
    shape.moveTo(-hw * 0.92, -hh + 0.04);
    shape.quadraticCurveTo(0, -hh - tipDrop, hw * 0.92, -hh + 0.04);
    shape.bezierCurveTo(hw * 1.04, -hh * 0.2, hw * 0.98, hh * 0.45, hw * 0.78, hh * 0.85);
    shape.quadraticCurveTo(0, hh * 1.15, -hw * 0.78, hh * 0.85);
    shape.bezierCurveTo(-hw * 0.98, hh * 0.45, -hw * 1.04, -hh * 0.2, -hw * 0.92, -hh + 0.04);
  } else {
    // Bottom arch: biting edge at top, rounded gum collar at bottom
    const tipRise = type === 'canine' ? 0.07 : 0.01;
    shape.moveTo(-hw * 0.88, hh - 0.04);
    shape.quadraticCurveTo(0, hh + tipRise, hw * 0.88, hh - 0.04);
    shape.bezierCurveTo(hw * 1.02, hh * 0.2, hw * 0.96, -hh * 0.45, hw * 0.76, -hh * 0.85);
    shape.quadraticCurveTo(0, -hh * 1.12, -hw * 0.76, -hh * 0.85);
    shape.bezierCurveTo(-hw * 0.96, -hh * 0.45, -hw * 1.02, hh * 0.2, -hw * 0.88, hh - 0.04);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSegments: 7,
    steps: 2,
    bevelSize: 0.095,
    bevelThickness: 0.16,
    curveSegments: 18,
  });

  geo.center();
  return { geo, w, h };
}

export default function Grillz3DCanvas({
  selectedTeeth,
  metalId,
  styleId,
  finishId,
  stoneId,
  autoRotate = true,
  resetSignal = 0,
  onToggleTooth,
  onHoverTooth,
}) {
  const containerRef = useRef(null);
  const sceneDataRef = useRef({
    toothMeshes: new Map(),
    controls: null,
    camera: null,
  });

  // Keep latest callbacks in refs so Three.js event listeners never go stale
  const callbacksRef = useRef({ onToggleTooth, onHoverTooth });
  callbacksRef.current = { onToggleTooth, onHoverTooth };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const envMap = createStudioEnvTexture(renderer);
    scene.environment = envMap;

    // Subtle key & rim lights
    const keyLight = new THREE.DirectionalLight(0xfff6e0, 1.4);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd8e6ff, 0.9);
    rimLight.position.set(-4, 2, -4);
    scene.add(rimLight);

    const archGroup = new THREE.Group();
    scene.add(archGroup);

    const toothMeshes = new Map();
    const interactiveMeshes = [];

    const buildArch = (teethList, archType) => {
      const count = teethList.length; // 10
      const yBase = archType === 'top' ? 0.54 : -0.54;
      const radiusX = 2.05;
      const radiusZ = 1.45;

      teethList.forEach((tooth, idx) => {
        // Angle from -52 deg (right) to +52 deg (left)
        const norm = (idx / (count - 1)) * 2 - 1; // -1..1
        const theta = norm * 1.02;

        const { geo, w, h } = createToothCrownGeometry(tooth.type, archType);

        const metalMat = new THREE.MeshPhysicalMaterial({
          color: 0xead18f,
          metalness: 1.0,
          roughness: 0.06,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          envMapIntensity: 1.65,
        });

        const mesh = new THREE.Mesh(geo, metalMat);
        mesh.position.set(
          Math.sin(theta) * radiusX,
          yBase + (archType === 'top' ? Math.abs(norm) * 0.06 : -Math.abs(norm) * 0.06),
          (Math.cos(theta) - 1) * radiusZ + 0.55
        );
        mesh.rotation.y = theta;
        mesh.userData = { toothId: tooth.id, tooth };

        // Optional Open-Face window insert
        const windowGeo = new THREE.PlaneGeometry(w * 0.58, h * 0.62);
        const windowMat = new THREE.MeshStandardMaterial({
          color: 0xf4efe6,
          roughness: 0.25,
          metalness: 0.05,
        });
        const windowMesh = new THREE.Mesh(windowGeo, windowMat);
        windowMesh.position.z = 0.27;
        windowMesh.visible = false;
        mesh.add(windowMesh);

        // Optional Deep-Cut horizontal bar
        const barGeo = new THREE.BoxGeometry(w * 0.92, 0.06, 0.06);
        const barMat = new THREE.MeshStandardMaterial({
          color: 0x111115,
          roughness: 0.4,
          metalness: 0.8,
        });
        const barMesh = new THREE.Mesh(barGeo, barMat);
        barMesh.position.z = 0.26;
        barMesh.visible = false;
        mesh.add(barMesh);

        // Optional Iced-Out 3D Diamond Pavé cluster
        const diamondGroup = new THREE.Group();
        const gemGeo = new THREE.OctahedronGeometry(0.052, 0);
        const gemMat = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          metalness: 0.1,
          roughness: 0.02,
          clearcoat: 1.0,
          envMapIntensity: 2.8,
        });
        const offsets = [
          [-0.1, 0.14],
          [0.1, 0.14],
          [0, 0.02],
          [-0.11, -0.11],
          [0.11, -0.11],
          [0, -0.21],
        ];
        offsets.forEach(([ox, oy]) => {
          const gem = new THREE.Mesh(gemGeo, gemMat);
          gem.position.set(ox, oy, 0.27);
          diamondGroup.add(gem);
        });
        diamondGroup.visible = false;
        mesh.add(diamondGroup);

        archGroup.add(mesh);
        interactiveMeshes.push(mesh);
        toothMeshes.set(tooth.id, {
          mesh,
          metalMat,
          windowMesh,
          barMesh,
          diamondGroup,
        });
      });
    };

    buildArch(TOP_TEETH, 'top');
    buildArch(BOTTOM_TEETH, 'bottom');

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.8;
    controls.maxDistance = 9.5;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.15;

    sceneDataRef.current = { toothMeshes, controls, camera };

    // Raycaster for hover + click-to-toggle tooth
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const getHitTooth = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      return hits.length > 0 ? hits[0].object.userData.toothId : null;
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
      envMap.dispose();
      renderer.dispose();
    };
  }, []);

  // Update 3D materials & visibility whenever user changes teeth, metal, style, or finish
  useEffect(() => {
    const { toothMeshes, controls } = sceneDataRef.current;
    if (!toothMeshes.size) return;

    const metalHex = getMetalHex(metalId);
    const roughness = getFinishRoughness(finishId);
    const isOpenFace = styleId === 'open-face';
    const isDeepCut = styleId === 'deep-cut';
    const isIced = styleId === 'iced-out' || (stoneId && stoneId !== 'none');

    toothMeshes.forEach(({ mesh, metalMat, windowMesh, barMesh, diamondGroup }, toothId) => {
      const isSelected = selectedTeeth.includes(toothId);

      if (isSelected) {
        metalMat.color.setHex(metalHex);
        metalMat.metalness = 1.0;
        metalMat.roughness = roughness;
        metalMat.transparent = false;
        metalMat.opacity = 1.0;
        metalMat.envMapIntensity = 1.75;
        mesh.scale.setScalar(1.0);
      } else {
        metalMat.color.setHex(0x2a2a34);
        metalMat.metalness = 0.15;
        metalMat.roughness = 0.55;
        metalMat.transparent = true;
        metalMat.opacity = 0.22;
        metalMat.envMapIntensity = 0.35;
        mesh.scale.setScalar(0.94);
      }

      windowMesh.visible = isSelected && isOpenFace;
      barMesh.visible = isSelected && isDeepCut;
      diamondGroup.visible = isSelected && isIced && !isOpenFace;
    });

    if (controls) {
      controls.autoRotate = autoRotate;
    }
  }, [selectedTeeth, metalId, styleId, finishId, stoneId, autoRotate]);

  // Reset camera when user clicks Reset 3D Angle
  useEffect(() => {
    if (resetSignal === 0) return;
    const { camera, controls } = sceneDataRef.current;
    if (camera && controls) {
      camera.position.set(0, 0.35, 6.4);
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
