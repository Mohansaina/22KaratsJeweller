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

  const PHOTO_TOOTH_MAP = {
    'T-R5': { x: 43, y: 151, w: 11, h: 27, arch: 'top', type: 'molar' },
    'T-R4': { x: 53, y: 145, w: 12, h: 33, arch: 'top', type: 'premolar' },
    'T-R3': { x: 65, y: 137, w: 21, h: 49, arch: 'top', type: 'canine' },
    'T-R2': { x: 87, y: 139, w: 24, h: 40, arch: 'top', type: 'incisor' },
    'T-R1': { x: 112, y: 134, w: 37, h: 47, arch: 'top', type: 'central' },
    'T-L1': { x: 151, y: 134, w: 37, h: 47, arch: 'top', type: 'central' },
    'T-L2': { x: 189, y: 139, w: 24, h: 40, arch: 'top', type: 'incisor' },
    'T-L3': { x: 214, y: 137, w: 21, h: 49, arch: 'top', type: 'canine' },
    'T-L4': { x: 235, y: 145, w: 12, h: 33, arch: 'top', type: 'premolar' },
    'T-L5': { x: 246, y: 151, w: 11, h: 27, arch: 'top', type: 'molar' },

    'B-R5': { x: 50, y: 232, w: 9, h: 24, arch: 'bottom', type: 'molar' },
    'B-R4': { x: 58, y: 223, w: 19, h: 36, arch: 'bottom', type: 'premolar' },
    'B-R3': { x: 76, y: 224, w: 25, h: 46, arch: 'bottom', type: 'canine' },
    'B-R2': { x: 101, y: 228, w: 24, h: 44, arch: 'bottom', type: 'incisor' },
    'B-R1': { x: 125, y: 230, w: 24, h: 43, arch: 'bottom', type: 'central' },
    'B-L1': { x: 151, y: 230, w: 24, h: 43, arch: 'bottom', type: 'central' },
    'B-L2': { x: 175, y: 228, w: 24, h: 44, arch: 'bottom', type: 'incisor' },
    'B-L3': { x: 199, y: 224, w: 25, h: 46, arch: 'bottom', type: 'canine' },
    'B-L4': { x: 223, y: 223, w: 19, h: 36, arch: 'bottom', type: 'premolar' },
    'B-L5': { x: 241, y: 232, w: 9, h: 24, arch: 'bottom', type: 'molar' },
  };

  const getAnatomicalToothPath = (box, inset = 0) => {
    const x = box.x + inset;
    const y = box.y + inset;
    const w = Math.max(6, box.w - inset * 2);
    const h = Math.max(8, box.h - inset * 2);
    const cx = x + w / 2;
    const r = x + w;
    const b = y + h;
    const isCanine = box.type === 'canine';

    if (box.arch === 'top') {
      const gumDip = inset > 0 ? 3 : 6;
      const taper = isCanine ? w * 0.16 : w * 0.08;
      const tipDrop = isCanine ? (inset > 0 ? 1.5 : 4) : 0;

      return [
        `M ${x + 1.5} ${y + gumDip}`,
        `Q ${cx} ${y - gumDip * 0.45} ${r - 1.5} ${y + gumDip}`,
        `C ${r + 0.5} ${y + h * 0.5} ${r - taper * 0.4} ${b - 4} ${r - taper} ${b - 1.5}`,
        isCanine
          ? `Q ${cx + w * 0.16} ${b + 1} ${cx} ${b + tipDrop} Q ${cx - w * 0.16} ${b + 1} ${x + taper} ${b - 1.5}`
          : `Q ${cx} ${b + 2} ${x + taper} ${b - 1.5}`,
        `C ${x + taper * 0.4} ${b - 4} ${x - 0.5} ${y + h * 0.5} ${x + 1.5} ${y + gumDip}`,
        'Z',
      ].join(' ');
    }

    const gumDip = inset > 0 ? 3 : 6;
    const taper = isCanine ? w * 0.14 : w * 0.07;

    return [
      `M ${x + taper} ${y + 1.5}`,
      `Q ${cx} ${y - 1.5} ${r - taper} ${y + 1.5}`,
      `C ${r - taper * 0.4} ${y + 5} ${r + 0.5} ${y + h * 0.5} ${r - 1.5} ${b - gumDip}`,
      `Q ${cx} ${b + gumDip * 0.45} ${x + 1.5} ${b - gumDip}`,
      `C ${x - 0.5} ${y + h * 0.5} ${x + taper * 0.4} ${y + 5} ${x + taper} ${y + 1.5}`,
      'Z',
    ].join(' ');
  };

  const renderToothSvg = (tooth) => {
    const box = PHOTO_TOOTH_MAP[tooth.id];
    if (!box) return null;

    const isSelected = selectedTeeth.includes(tooth.id);
    const isHovered = hoveredToothId === tooth.id;
    const isOpenFace = isSelected && styleId === 'open-face';
    const isDeepCut = isSelected && styleId === 'deep-cut';
    const isDiamondCut = isSelected && styleId === 'diamond-cut';
    const isIced =
      isSelected && (styleId === 'iced-out' || pricing.stone.id !== 'none');

    const outerPath = getAnatomicalToothPath(box, 0);
    const innerPath = getAnatomicalToothPath(box, 3.8);
    const isYellowOrRose = pricing.metal.tone === 'Yellow' || pricing.metal.tone === 'Rose';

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
        {/* Unselected teeth get a subtle dark mask so selected grillz pop */}
        <path
          d={outerPath}
          fill={
            isSelected
              ? isYellowOrRose
                ? pricing.metal.previewFill
                : 'rgba(255, 255, 255, 0.14)'
              : isHovered
                ? 'rgba(207, 167, 94, 0.28)'
                : 'rgba(6, 6, 6, 0.64)'
          }
          fillOpacity={isSelected && isYellowOrRose ? 0.62 : 1}
          style={isSelected && isYellowOrRose ? { mixBlendMode: 'color' } : undefined}
          stroke={
            isHovered
              ? '#ffffff'
              : isSelected
                ? pricing.metal.previewFill
                : 'rgba(207, 167, 94, 0.22)'
          }
          strokeWidth={isHovered ? 1.8 : isSelected ? 1.4 : 0.6}
        />

        {/* Open-face cutout window */}
        {isOpenFace && (
          <path
            d={innerPath}
            fill="rgba(245, 239, 228, 0.86)"
            stroke={pricing.metal.previewStroke}
            strokeWidth={1.1}
          />
        )}

        {/* Deep-cut horizontal bar */}
        {isDeepCut && (
          <line
            x1={box.x + 2}
            y1={box.y + box.h / 2}
            x2={box.x + box.w - 2}
            y2={box.y + box.h / 2}
            stroke="#111111"
            strokeOpacity={0.75}
            strokeWidth={2}
          />
        )}

        {/* Diamond-cut facets */}
        {isDiamondCut && (
          <>
            <line
              x1={box.x + 4}
              y1={box.y + 6}
              x2={box.x + box.w - 4}
              y2={box.y + box.h - 6}
              stroke="#ffffff"
              strokeWidth={1}
              strokeOpacity={0.8}
            />
            <line
              x1={box.x + box.w - 4}
              y1={box.y + 6}
              x2={box.x + 4}
              y2={box.y + box.h - 6}
              stroke="#ffffff"
              strokeWidth={1}
              strokeOpacity={0.8}
            />
          </>
        )}

        {/* Iced-out VVS diamond pavé */}
        {isIced && !isOpenFace && (
          <>
            <circle cx={box.x + box.w * 0.34} cy={box.y + box.h * 0.32} r={1.6} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.66} cy={box.y + box.h * 0.32} r={1.6} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.5} cy={box.y + box.h * 0.5} r={1.9} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.34} cy={box.y + box.h * 0.68} r={1.6} fill="#ffffff" />
            <circle cx={box.x + box.w * 0.66} cy={box.y + box.h * 0.68} r={1.6} fill="#ffffff" />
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

              {/* Photorealistic Dental Mould + Interactive SVG Overlay */}
              <div className="svg-arch-wrapper">
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '3 / 4',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    backgroundColor: '#0a0a0a',
                  }}
                >
                  <img
                    src="/media/grillz-mould-preview.jpg"
                    alt="22 KARATS Custom Grillz on Dental Mould"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      userSelect: 'none',
                    }}
                  />
                  <svg
                    viewBox="0 0 300 400"
                    className="svg-arch-diagram"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                    }}
                    role="group"
                    aria-label="Interactive Upper and Lower Dental Arch"
                  >
                    <text
                      x="150"
                      y="32"
                      textAnchor="middle"
                      fontSize="9"
                      letterSpacing="2.2"
                      fill="#e5c787"
                    >
                      UPPER ARCH (TOP TEETH)
                    </text>

                    {TOP_TEETH.map(renderToothSvg)}
                    {BOTTOM_TEETH.map(renderToothSvg)}

                    <text
                      x="150"
                      y="378"
                      textAnchor="middle"
                      fontSize="9"
                      letterSpacing="2.2"
                      fill="#e5c787"
                    >
                      LOWER ARCH (BOTTOM TEETH)
                    </text>
                  </svg>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginTop: '0.5rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <p className="svg-hint" style={{ marginTop: 0, textAlign: 'left' }}>
                    {hoveredToothId
                      ? `${[...TOP_TEETH, ...BOTTOM_TEETH].find((t) => t.id === hoveredToothId)?.name} (${selectedTeeth.includes(hoveredToothId) ? 'Selected' : 'Click to add'})`
                      : `Tap any tooth on the mould • ${selectedTeeth.length}/20 selected`}
                  </p>
                  <button
                    type="button"
                    className={`mini-filter-pill ${mirrorSymmetry ? 'active' : ''}`}
                    onClick={() => setMirrorSymmetry((prev) => !prev)}
                  >
                    Mirror L ↔ R: {mirrorSymmetry ? 'ON' : 'OFF'}
                  </button>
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
