'use client';
import React, { useState, useMemo } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import {
  TOP_TEETH,
  BOTTOM_TEETH,
  GRILLZ_PRESETS,
  METAL_OPTIONS,
  DESIGN_STYLES,
  FINISH_OPTIONS,
  STONE_OPTIONS,
  MOLD_KIT_PRICE_GBP,
  RUSH_PRODUCTION_PRICE_GBP,
  formatToothSummary,
  calculateGrillzPrice,
} from '../../src/data/grillz';
import { useStore } from '../../src/context/StoreContext';
import { SiteHeader, SiteFooter } from '../../src/components/SiteChrome';

export default function GrillzBuilderPage() {
  const { addToCart } = useStore();

  const [selectedTeeth, setSelectedTeeth] = useState([
    'T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3',
  ]);
  const [activePreset, setActivePreset] = useState('top-6');
  const [metalId, setMetalId] = useState('14ct-yellow');
  const [styleId, setStyleId] = useState('solid-classic');
  const [finishId, setFinishId] = useState('high-polish');
  const [stoneId, setStoneId] = useState('none');
  const [moldKit, setMoldKit] = useState(true);
  const [rushProduction, setRushProduction] = useState(false);
  const [engraving, setEngraving] = useState('');
  const [hoveredToothId, setHoveredToothId] = useState(null);
  const [mirrorSymmetry, setMirrorSymmetry] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [motion3D, setMotion3D] = useState(true);

  // Collapsible step state (helpful on mobile; all open by default on desktop)
  const [openSteps, setOpenSteps] = useState({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
  });

  const toggleStep = (stepNum) => {
    setOpenSteps((prev) => ({ ...prev, [stepNum]: !prev[stepNum] }));
  };

  const getMirrorToothId = (toothId) => {
    if (toothId.includes('-R')) return toothId.replace('-R', '-L');
    if (toothId.includes('-L')) return toothId.replace('-L', '-R');
    return toothId;
  };

  const toggleTooth = (toothId) => {
    setActivePreset('custom');
    const mirrorId = getMirrorToothId(toothId);
    setSelectedTeeth((prev) => {
      const isRemoving = prev.includes(toothId);
      if (mirrorSymmetry && mirrorId !== toothId) {
        if (isRemoving) {
          return prev.filter((id) => id !== toothId && id !== mirrorId);
        }
        const next = new Set(prev);
        next.add(toothId);
        next.add(mirrorId);
        return Array.from(next);
      }
      return isRemoving
        ? prev.filter((id) => id !== toothId)
        : [...prev, toothId];
    });
  };

  const applyPreset = (preset) => {
    setActivePreset(preset.id);
    setSelectedTeeth(preset.teeth);
    if (preset.recommendedStyle) {
      setStyleId(preset.recommendedStyle);
    }
  };

  const handleStyleChange = (newStyleId) => {
    setStyleId(newStyleId);
    const chosen = DESIGN_STYLES.find((s) => s.id === newStyleId);
    if (newStyleId === 'iced-out' && stoneId === 'none') {
      setStoneId('moissanite');
    } else if (chosen && !chosen.supportsStones) {
      setStoneId('none');
    }
  };

  const pricing = useMemo(
    () =>
      calculateGrillzPrice({
        selectedTeeth,
        metalId,
        styleId,
        stoneId,
        moldKit,
        rushProduction,
      }),
    [selectedTeeth, metalId, styleId, stoneId, moldKit, rushProduction]
  );

  const selectedFinish =
    FINISH_OPTIONS.find((f) => f.id === finishId) || FINISH_OPTIONS[0];
  const teethSummary = formatToothSummary(selectedTeeth);

  const handleAddToCart = () => {
    if (selectedTeeth.length === 0) return;

    addToCart(
      {
        id: 'custom-grillz-build',
        isCustomGrillz: true,
        styleCode: `22K-CUSTOM-${selectedTeeth.length}T`,
        title: `Custom ${teethSummary} Grillz (${pricing.metal.label})`,
        category: 'Custom Grillz',
        metal: pricing.metal.label,
        availability: 'Custom Made',
        price: pricing.totalPrice,
        priceLabel: `£${pricing.totalPrice.toLocaleString()} • Custom Made`,
        customSpecs: {
          teethSummary,
          toothCount: selectedTeeth.length,
          toothIds: selectedTeeth,
          metal: pricing.metal.label,
          style: pricing.style.label,
          finish: selectedFinish.label,
          stones: pricing.stone.label,
          moldKit,
          rushProduction,
          engraving: engraving.trim(),
          leadTime: pricing.leadTime,
        },
      },
      true
    );
  };

  const SET_3D_TEETH_TOP = {
    'T-R3': { x: 12, y: 23, w: 34, h: 81, arch: 'top', type: 'canine' },
    'T-R2': { x: 44, y: 34, w: 39, h: 73, arch: 'top', type: 'incisor' },
    'T-R1': { x: 82, y: 25, w: 63, h: 90, arch: 'top', type: 'central' },
    'T-L1': { x: 145, y: 25, w: 61, h: 90, arch: 'top', type: 'central' },
    'T-L2': { x: 204, y: 34, w: 38, h: 72, arch: 'top', type: 'incisor' },
    'T-L3': { x: 238, y: 22, w: 32, h: 79, arch: 'top', type: 'canine' },
  };

  const SET_3D_TEETH_BOTTOM = {
    'B-R3': { x: 12, y: 60, w: 34, h: 81, arch: 'bottom', type: 'canine' },
    'B-R2': { x: 44, y: 58, w: 39, h: 73, arch: 'bottom', type: 'incisor' },
    'B-R1': { x: 82, y: 50, w: 63, h: 90, arch: 'bottom', type: 'central' },
    'B-L1': { x: 145, y: 50, w: 61, h: 90, arch: 'bottom', type: 'central' },
    'B-L2': { x: 204, y: 58, w: 38, h: 72, arch: 'bottom', type: 'incisor' },
    'B-L3': { x: 238, y: 60, w: 32, h: 79, arch: 'bottom', type: 'canine' },
  };

  const getCrownPath3D = (box, inset = 0) => {
    const x = box.x + inset;
    const y = box.y + inset;
    const w = Math.max(8, box.w - inset * 2);
    const h = Math.max(10, box.h - inset * 2);
    const cx = x + w / 2;
    const r = x + w;
    const b = y + h;

    if (box.arch === 'top') {
      const dome = Math.min(28, h * 0.34);
      return [
        `M ${x + 2} ${y + dome}`,
        `Q ${cx} ${y - dome * 0.45} ${r - 2} ${y + dome}`,
        `C ${r + 1} ${y + h * 0.6} ${r - 2} ${b - 6} ${r - 4} ${b - 2}`,
        `Q ${cx} ${b + 3} ${x + 4} ${b - 2}`,
        `C ${x + 2} ${b - 6} ${x - 1} ${y + h * 0.6} ${x + 2} ${y + dome}`,
        'Z',
      ].join(' ');
    }

    const dome = Math.min(28, h * 0.34);
    return [
      `M ${x + 4} ${y + 2}`,
      `Q ${cx} ${y - 3} ${r - 4} ${y + 2}`,
      `C ${r - 2} ${y + 6} ${r + 1} ${y + h * 0.4} ${r - 2} ${b - dome}`,
      `Q ${cx} ${b + dome * 0.45} ${x + 2} ${b - dome}`,
      `C ${x - 1} ${y + h * 0.4} ${x + 2} ${y + 6} ${x + 4} ${y + 2}`,
      'Z',
    ].join(' ');
  };

  const getMetalImageFilter = () => {
    if (pricing.metal.tone === 'White') {
      return 'saturate(0.06) brightness(1.12) contrast(1.06)';
    }
    if (pricing.metal.tone === 'Rose') {
      return 'hue-rotate(-24deg) saturate(1.45) brightness(0.98)';
    }
    if (pricing.metal.id.startsWith('22ct')) {
      return 'saturate(1.55) contrast(1.06) brightness(0.96)';
    }
    if (pricing.metal.id.startsWith('18ct')) {
      return 'saturate(1.28) contrast(1.03)';
    }
    if (pricing.metal.id.startsWith('9ct')) {
      return 'saturate(0.85) brightness(1.02)';
    }
    return 'saturate(1.1)';
  };

  const handleStageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 14).toFixed(2)),
      ry: Number((nx * 18).toFixed(2)),
    });
  };

  const renderToothOverlay3D = (tooth, mapObj) => {
    const box = mapObj[tooth.id];
    if (!box) return null;

    const isSelected = selectedTeeth.includes(tooth.id);
    const isHovered = hoveredToothId === tooth.id;
    const isOpenFace = isSelected && styleId === 'open-face';
    const isDeepCut = isSelected && styleId === 'deep-cut';
    const isDiamondCut = isSelected && styleId === 'diamond-cut';
    const isIced =
      isSelected && (styleId === 'iced-out' || pricing.stone.id !== 'none');

    const outerPath = getCrownPath3D(box, 0);
    const innerPath = getCrownPath3D(box, 5.5);

    return (
      <g
        key={tooth.id}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        aria-label={`${tooth.name} (${isSelected ? 'Selected' : 'Not selected'})`}
        onClick={() => toggleTooth(tooth.id)}
        onMouseEnter={() => setHoveredToothId(tooth.id)}
        onMouseLeave={() => setHoveredToothId(null)}
        onFocus={() => setHoveredToothId(tooth.id)}
        onBlur={() => setHoveredToothId(null)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTooth(tooth.id);
          }
        }}
        style={{ cursor: 'pointer', outline: 'none' }}
      >
        <path
          d={outerPath}
          fill={
            isSelected
              ? 'rgba(255, 255, 255, 0.01)'
              : isHovered
                ? 'rgba(228, 217, 177, 0.25)'
                : 'rgba(8, 8, 12, 0.78)'
          }
          stroke={
            isHovered
              ? '#fffdf8'
              : isSelected
                ? 'rgba(228, 217, 177, 0.55)'
                : 'rgba(228, 217, 177, 0.16)'
          }
          strokeWidth={isHovered ? 1.8 : isSelected ? 0.9 : 0.6}
        />

        {isOpenFace && (
          <path
            d={innerPath}
            fill="rgba(248, 244, 236, 0.9)"
            stroke={pricing.metal.previewStroke}
            strokeWidth={1.3}
          />
        )}

        {isDeepCut && (
          <line
            x1={box.x + 3}
            y1={box.y + box.h / 2}
            x2={box.x + box.w - 3}
            y2={box.y + box.h / 2}
            stroke="#0b0b0e"
            strokeOpacity={0.82}
            strokeWidth={3}
          />
        )}

        {isDiamondCut && (
          <>
            <line
              x1={box.x + 7}
              y1={box.y + 12}
              x2={box.x + box.w - 7}
              y2={box.y + box.h - 12}
              stroke="#ffffff"
              strokeWidth={1.3}
              strokeOpacity={0.82}
            />
            <line
              x1={box.x + box.w - 7}
              y1={box.y + 12}
              x2={box.x + 7}
              y2={box.y + box.h - 12}
              stroke="#ffffff"
              strokeWidth={1.3}
              strokeOpacity={0.82}
            />
          </>
        )}

        {isIced && !isOpenFace && (
          <>
            <circle cx={box.x + box.w * 0.35} cy={box.y + box.h * 0.32} r={2.2} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.65} cy={box.y + box.h * 0.32} r={2.2} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.5} cy={box.y + box.h * 0.48} r={2.6} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.35} cy={box.y + box.h * 0.66} r={2.2} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.65} cy={box.y + box.h * 0.66} r={2.2} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.5} cy={box.y + box.h * 0.8} r={2.1} fill="#ffffff" />
          </>
        )}
      </g>
    );
  };

  return (
    <div className="app-shell">
      <SiteHeader />

      {/* Page Hero Header */}
      <section className="builder-hero">
        <div className="builder-hero-inner">
          <p className="hero-eyebrow" style={{ color: '#e5c787' }}>
            22 KARATS • BIRMINGHAM JEWELLERY QUARTER
          </p>
          <h1 className="builder-title">Interactive Custom Grillz Builder</h1>
          <p className="builder-subtitle">
            Click individual teeth or select a preset, choose your precious
            metal and finish, and get an instant bespoke quote.
          </p>
        </div>
      </section>

      {/* Main 2-Column Configurator */}
      <main className="builder-main">
        <div className="builder-grid">
          {/* LEFT: Sticky Live Visual Preview */}
          <aside className="builder-preview-col">
            <div className="builder-preview-card">
              <div className="preview-card-top">
                <div>
                  <span className="preview-badge">Live 22K Preview</span>
                  <h2 className="preview-heading">{teethSummary}</h2>
                </div>
                <div className="preview-price-box">
                  <span className="preview-price-label">Estimated Total</span>
                  <span className="preview-price-value">
                    £{pricing.totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* 3D Interactive Grillz Stage */}
              <div className="svg-arch-wrapper">
                <div
                  className="grillz-3d-stage"
                  onMouseMove={handleStageMouseMove}
                  onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                >
                  <div
                    className={`grillz-3d-card ${motion3D ? 'grillz-3d-float' : ''}`}
                    style={{
                      transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    }}
                  >
                    {/* Specular 3D Gold Sheen Sweep */}
                    {motion3D && <div className="grillz-3d-sheen" aria-hidden="true" />}

                    {/* UPPER ARCH 3D SET */}
                    <div className="grillz-arch-box">
                      <span className="grillz-arch-tag">UPPER ARCH</span>
                      <img
                        src="/media/grillz-3d-set.jpg"
                        alt="22 KARATS 3D Top Grillz Set"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          filter: getMetalImageFilter(),
                          transition: 'filter 0.35s ease',
                        }}
                      />
                      <svg
                        viewBox="0 0 300 180"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                        }}
                        role="group"
                        aria-label="Interactive Upper Grillz Teeth"
                      >
                        {TOP_TEETH.map((t) => renderToothOverlay3D(t, SET_3D_TEETH_TOP))}
                      </svg>
                    </div>

                    {/* LOWER ARCH 3D SET (Mirrored 3D Set) */}
                    <div className="grillz-arch-box" style={{ marginTop: '0.5rem' }}>
                      <span className="grillz-arch-tag">LOWER ARCH</span>
                      <img
                        src="/media/grillz-3d-set.jpg"
                        alt="22 KARATS 3D Bottom Grillz Set"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          transform: 'scaleY(-1)',
                          filter: getMetalImageFilter(),
                          transition: 'filter 0.35s ease',
                        }}
                      />
                      <svg
                        viewBox="0 0 300 180"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                        }}
                        role="group"
                        aria-label="Interactive Lower Grillz Teeth"
                      >
                        {BOTTOM_TEETH.map((t) => renderToothOverlay3D(t, SET_3D_TEETH_BOTTOM))}
                      </svg>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginTop: '0.6rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <p className="svg-hint" style={{ marginTop: 0, textAlign: 'left' }}>
                    {hoveredToothId
                      ? `${[...TOP_TEETH, ...BOTTOM_TEETH].find((t) => t.id === hoveredToothId)?.name} (${selectedTeeth.includes(hoveredToothId) ? 'Selected' : 'Click to add'})`
                      : `Move cursor for 3D angle • Tap any tooth (${selectedTeeth.length} selected)`}
                  </p>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`mini-filter-pill ${motion3D ? 'active' : ''}`}
                      onClick={() => setMotion3D((prev) => !prev)}
                    >
                      3D Motion: {motion3D ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      className={`mini-filter-pill ${mirrorSymmetry ? 'active' : ''}`}
                      onClick={() => setMirrorSymmetry((prev) => !prev)}
                    >
                      Mirror L ↔ R: {mirrorSymmetry ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Spec Readout */}
              <div className="preview-specs-list">
                <div className="preview-spec-row">
                  <span>Metal</span>
                  <strong>{pricing.metal.label}</strong>
                </div>
                <div className="preview-spec-row">
                  <span>Style &amp; Finish</span>
                  <strong>
                    {pricing.style.label} • {selectedFinish.label}
                  </strong>
                </div>
                <div className="preview-spec-row">
                  <span>Stones</span>
                  <strong>{pricing.stone.label}</strong>
                </div>
                <div className="preview-spec-row">
                  <span>Lead Time</span>
                  <strong>{pricing.leadTime}</strong>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT: Scrollable 5-Step Controls */}
          <div className="builder-controls-col">
            {/* STEP 1 */}
            <section className="builder-step-card">
              <button
                type="button"
                className="step-header-btn"
                onClick={() => toggleStep(1)}
                aria-expanded={openSteps[1]}
              >
                <div>
                  <span className="step-eyebrow">Step 1</span>
                  <h3 className="step-title">
                    Arch &amp; Tooth Selection ({selectedTeeth.length} Selected)
                  </h3>
                </div>
                {openSteps[1] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {openSteps[1] && (
                <div className="step-body">
                  <p className="step-help">
                    Use a quick preset below or click individual teeth on the
                    diagram.
                  </p>
                  <div className="preset-grid">
                    {GRILLZ_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={`preset-pill ${
                          activePreset === preset.id ? 'active' : ''
                        }`}
                        onClick={() => applyPreset(preset)}
                      >
                        {preset.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="preset-pill"
                      onClick={() => {
                        setActivePreset('none');
                        setSelectedTeeth([]);
                      }}
                    >
                      <RotateCcw size={13} style={{ marginRight: '4px' }} />
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* STEP 2 */}
            <section className="builder-step-card">
              <button
                type="button"
                className="step-header-btn"
                onClick={() => toggleStep(2)}
                aria-expanded={openSteps[2]}
              >
                <div>
                  <span className="step-eyebrow">Step 2</span>
                  <h3 className="step-title">
                    Metal Type &amp; Purity ({pricing.metal.label})
                  </h3>
                </div>
                {openSteps[2] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {openSteps[2] && (
                <div className="step-body">
                  <div className="metal-grid">
                    {METAL_OPTIONS.map((metal) => {
                      const isSelected = metal.id === metalId;
                      return (
                        <button
                          key={metal.id}
                          type="button"
                          className={`metal-card ${isSelected ? 'active' : ''}`}
                          onClick={() => setMetalId(metal.id)}
                        >
                          <span
                            className="metal-swatch"
                            style={{ background: metal.swatch }}
                          />
                          <div className="metal-meta">
                            <span className="metal-name">{metal.label}</span>
                            <span className="metal-rate">
                              £{Math.round(55 * metal.multiplier)} / tooth
                            </span>
                          </div>
                          {isSelected && <Check size={15} className="metal-check" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            {/* STEP 3 */}
            <section className="builder-step-card">
              <button
                type="button"
                className="step-header-btn"
                onClick={() => toggleStep(3)}
                aria-expanded={openSteps[3]}
              >
                <div>
                  <span className="step-eyebrow">Step 3</span>
                  <h3 className="step-title">
                    Design Style &amp; Surface Finish ({pricing.style.label})
                  </h3>
                </div>
                {openSteps[3] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {openSteps[3] && (
                <div className="step-body">
                  <div className="style-option-list">
                    {DESIGN_STYLES.map((style) => (
                      <button
                        key={style.id}
                        type="button"
                        className={`style-option-row ${
                          style.id === styleId ? 'active' : ''
                        }`}
                        onClick={() => handleStyleChange(style.id)}
                      >
                        <div>
                          <div className="option-row-title">{style.label}</div>
                          <div className="option-row-sub">{style.subtitle}</div>
                        </div>
                        <span className="option-row-price">
                          {style.perToothAddon === 0
                            ? 'Included'
                            : `+£${style.perToothAddon}/tooth`}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div style={{ marginTop: '1.15rem' }}>
                    <div className="sub-label">Surface Finish</div>
                    <div className="preset-grid">
                      {FINISH_OPTIONS.map((finish) => (
                        <button
                          key={finish.id}
                          type="button"
                          className={`preset-pill ${
                            finishId === finish.id ? 'active' : ''
                          }`}
                          onClick={() => setFinishId(finish.id)}
                        >
                          {finish.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* STEP 4 */}
            <section className="builder-step-card">
              <button
                type="button"
                className="step-header-btn"
                onClick={() => toggleStep(4)}
                aria-expanded={openSteps[4]}
              >
                <div>
                  <span className="step-eyebrow">Step 4</span>
                  <h3 className="step-title">Stones &amp; Custom Add-Ons</h3>
                </div>
                {openSteps[4] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {openSteps[4] && (
                <div className="step-body">
                  <div className="sub-label">Stone Setting</div>
                  {!pricing.style.supportsStones ? (
                    <p className="step-help">
                      Stone setting is available on <strong>Iced Out / Bust Down</strong>,{' '}
                      <strong>Open Face / Cutout</strong>, and{' '}
                      <strong>Deep Cut / Bar</strong> styles.
                    </p>
                  ) : (
                    <div className="style-option-list">
                      {STONE_OPTIONS.map((stone) => (
                        <button
                          key={stone.id}
                          type="button"
                          className={`style-option-row ${
                            stone.id === stoneId ? 'active' : ''
                          }`}
                          onClick={() => setStoneId(stone.id)}
                        >
                          <div className="option-row-title">{stone.label}</div>
                          <span className="option-row-price">
                            {stone.perToothAddon === 0
                              ? '£0'
                              : `+£${stone.perToothAddon}/tooth`}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="addons-stack">
                    <label className="addon-checkbox-row">
                      <input
                        type="checkbox"
                        checked={moldKit}
                        onChange={(e) => setMoldKit(e.target.checked)}
                      />
                      <div>
                        <div className="option-row-title">
                          Include At-Home Dental Impression Mold Kit
                        </div>
                        <div className="option-row-sub">
                          Required for custom fit unless visiting 1 Warstone Lane
                          in person
                        </div>
                      </div>
                      <span className="option-row-price">
                        +£{MOLD_KIT_PRICE_GBP}
                      </span>
                    </label>

                    <label className="addon-checkbox-row">
                      <input
                        type="checkbox"
                        checked={rushProduction}
                        onChange={(e) => setRushProduction(e.target.checked)}
                      />
                      <div>
                        <div className="option-row-title">
                          Priority Rush Production (5–7 Business Days)
                        </div>
                        <div className="option-row-sub">
                          Expedited casting, setting &amp; hand-polishing
                        </div>
                      </div>
                      <span className="option-row-price">
                        +£{RUSH_PRODUCTION_PRICE_GBP}
                      </span>
                    </label>

                    <div>
                      <label htmlFor="grillz-engraving" className="sub-label">
                        Custom Engraving / Fit Notes (Optional)
                      </label>
                      <input
                        id="grillz-engraving"
                        type="text"
                        className="form-field"
                        placeholder="e.g. '22K' inside cap, extra-snug fit, specific tooth initials..."
                        value={engraving}
                        onChange={(e) => setEngraving(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* STEP 5 */}
            <section className="builder-step-card builder-summary-card">
              <div className="step-eyebrow">Step 5 • Live Summary</div>
              <h3 className="step-title" style={{ marginBottom: '1rem' }}>
                Your Custom Grillz Specification
              </h3>

              <div className="summary-breakdown">
                <div className="summary-line">
                  <span>
                    Teeth ({teethSummary} • {pricing.toothCount} teeth)
                  </span>
                  <span>£{pricing.metalCost.toLocaleString()}</span>
                </div>
                <div className="summary-line">
                  <span>
                    Style ({pricing.style.label} • {selectedFinish.label})
                  </span>
                  <span>
                    {pricing.styleCost > 0
                      ? `+£${pricing.styleCost.toLocaleString()}`
                      : 'Included'}
                  </span>
                </div>
                <div className="summary-line">
                  <span>Stones ({pricing.stone.label})</span>
                  <span>
                    {pricing.stoneCost > 0
                      ? `+£${pricing.stoneCost.toLocaleString()}`
                      : '£0'}
                  </span>
                </div>
                {moldKit && (
                  <div className="summary-line">
                    <span>Dental Mold Kit</span>
                    <span>+£{pricing.moldKitCost}</span>
                  </div>
                )}
                {rushProduction && (
                  <div className="summary-line">
                    <span>Priority Rush Production</span>
                    <span>+£{pricing.rushCost}</span>
                  </div>
                )}
                <div className="summary-line total">
                  <span>Estimated Total</span>
                  <span>£{pricing.totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn-pill-primary"
                style={{ width: '100%', marginTop: '1.15rem' }}
                disabled={selectedTeeth.length === 0}
                onClick={handleAddToCart}
              >
                {selectedTeeth.length === 0
                  ? 'Select at least 1 tooth to continue'
                  : `Add Custom Grillz to Cart — £${pricing.totalPrice.toLocaleString()}`}
              </button>
            </section>
          </div>
        </div>
      </main>

      {/* How It Works 3-Step Strip */}
      <section className="how-it-works-strip">
        <div className="how-it-works-inner">
          <div className="how-header">
            <p className="hero-eyebrow" style={{ color: '#5a544a' }}>
              Bespoke Process
            </p>
            <h2 className="section-serif-heading">How Custom Grillz Work</h2>
          </div>
          <div className="how-grid">
            <div className="how-card">
              <div className="how-step-num">01</div>
              <h4>Design Online</h4>
              <p>
                Select your teeth, gold purity, style, and diamond setting using
                our live builder above.
              </p>
            </div>
            <div className="how-card">
              <div className="how-step-num">02</div>
              <h4>Receive Mold Kit &amp; Return</h4>
              <p>
                Take your impression in 5 minutes with our tracked kit—or book
                a fitting at 1 Warstone Lane, Birmingham.
              </p>
            </div>
            <div className="how-card">
              <div className="how-step-num">03</div>
              <h4>Handcrafted &amp; Shipped</h4>
              <p>
                Cast, stone-set, and mirror-polished in our Jewellery Quarter
                workshop, then dispatched insured.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
