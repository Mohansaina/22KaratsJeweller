'use client';
import React, { useState, useMemo } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ShieldCheck,
  Package,
  Gem,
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
  const [metalId, setMetalId] = useState('14k-yellow');
  const [styleId, setStyleId] = useState('solid-classic');
  const [finishId, setFinishId] = useState('high-polish');
  const [stoneId, setStoneId] = useState('none');
  const [moldKit, setMoldKit] = useState(true);
  const [rushProduction, setRushProduction] = useState(false);
  const [engraving, setEngraving] = useState('');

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

  const toggleTooth = (toothId) => {
    setActivePreset('custom');
    setSelectedTeeth((prev) =>
      prev.includes(toothId)
        ? prev.filter((id) => id !== toothId)
        : [...prev, toothId]
    );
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

  const renderToothSvg = (tooth) => {
    const isSelected = selectedTeeth.includes(tooth.id);
    const fill = isSelected ? pricing.metal.previewFill : '#faf7f2';
    const stroke = isSelected ? pricing.metal.previewStroke : '#cbbba3';
    const isOpenFace = isSelected && styleId === 'open-face';
    const isDeepCut = isSelected && styleId === 'deep-cut';
    const isDiamondCut = isSelected && styleId === 'diamond-cut';
    const isIced =
      isSelected && (styleId === 'iced-out' || pricing.stone.id !== 'none');

    return (
      <g
        key={tooth.id}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        aria-label={`${tooth.name} (${isSelected ? 'Selected' : 'Not selected'})`}
        onClick={() => toggleTooth(tooth.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTooth(tooth.id);
          }
        }}
        style={{ cursor: 'pointer', outline: 'none' }}
      >
        <rect
          x={tooth.x}
          y={tooth.y}
          width={tooth.w}
          height={tooth.h}
          rx={tooth.r}
          fill={fill}
          stroke={stroke}
          strokeWidth={isSelected ? 2.2 : 1.3}
        />

        {/* Open-face window cutout */}
        {isOpenFace && (
          <rect
            x={tooth.x + 5}
            y={tooth.y + 6}
            width={tooth.w - 10}
            height={tooth.h - 12}
            rx={4}
            fill="#faf7f2"
            stroke={stroke}
            strokeWidth={1.2}
          />
        )}

        {/* Deep-cut horizontal bar */}
        {isDeepCut && (
          <line
            x1={tooth.x + 3}
            y1={tooth.y + tooth.h / 2}
            x2={tooth.x + tooth.w - 3}
            y2={tooth.y + tooth.h / 2}
            stroke={stroke}
            strokeWidth={2}
          />
        )}

        {/* Diamond-cut crosshatch */}
        {isDiamondCut && (
          <>
            <line
              x1={tooth.x + 5}
              y1={tooth.y + 6}
              x2={tooth.x + tooth.w - 5}
              y2={tooth.y + tooth.h - 6}
              stroke="#ffffff"
              strokeWidth={1.2}
              strokeOpacity={0.85}
            />
            <line
              x1={tooth.x + tooth.w - 5}
              y1={tooth.y + 6}
              x2={tooth.x + 5}
              y2={tooth.y + tooth.h - 6}
              stroke="#ffffff"
              strokeWidth={1.2}
              strokeOpacity={0.85}
            />
          </>
        )}

        {/* Iced-out diamond pavé dots */}
        {isIced && !isOpenFace && (
          <>
            <circle cx={tooth.x + tooth.w * 0.32} cy={tooth.y + tooth.h * 0.3} r={2} fill="#ffffff" />
            <circle cx={tooth.x + tooth.w * 0.68} cy={tooth.y + tooth.h * 0.3} r={2} fill="#ffffff" />
            <circle cx={tooth.x + tooth.w * 0.5} cy={tooth.y + tooth.h * 0.52} r={2.2} fill="#ffffff" />
            <circle cx={tooth.x + tooth.w * 0.32} cy={tooth.y + tooth.h * 0.72} r={2} fill="#ffffff" />
            <circle cx={tooth.x + tooth.w * 0.68} cy={tooth.y + tooth.h * 0.72} r={2} fill="#ffffff" />
          </>
        )}

        <text
          x={tooth.x + tooth.w / 2}
          y={tooth.arch === 'top' ? tooth.y - 7 : tooth.y + tooth.h + 13}
          textAnchor="middle"
          fontSize="8.5"
          fontWeight={isSelected ? '700' : '500'}
          fill={isSelected ? '#cfa75e' : '#8b8173'}
        >
          {tooth.shortLabel}
        </text>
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

              {/* Interactive SVG Arch Diagram */}
              <div className="svg-arch-wrapper">
                <svg
                  viewBox="0 0 412 315"
                  className="svg-arch-diagram"
                  role="group"
                  aria-label="Interactive Upper and Lower Dental Arch"
                >
                  {/* Soft gum-line guides */}
                  <path
                    d="M 32 145 Q 206 32 380 145"
                    fill="none"
                    stroke="#3a2f26"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 34 176 Q 206 286 378 176"
                    fill="none"
                    stroke="#3a2f26"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />

                  <text
                    x="206"
                    y="28"
                    textAnchor="middle"
                    fontSize="10.5"
                    letterSpacing="2.4"
                    fill="#e5c787"
                  >
                    UPPER ARCH (TOP TEETH)
                  </text>

                  {TOP_TEETH.map(renderToothSvg)}

                  <line
                    x1="34"
                    y1="160"
                    x2="378"
                    y2="160"
                    stroke="#3a332b"
                    strokeWidth="1"
                  />

                  {BOTTOM_TEETH.map(renderToothSvg)}

                  <text
                    x="206"
                    y="296"
                    textAnchor="middle"
                    fontSize="10.5"
                    letterSpacing="2.4"
                    fill="#e5c787"
                  >
                    LOWER ARCH (BOTTOM TEETH)
                  </text>
                </svg>
                <p className="svg-hint">
                  Tap any tooth to toggle • {selectedTeeth.length} of 20 teeth
                  selected
                </p>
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
              <div className="how-icon">
                <Sparkles size={20} />
              </div>
              <div className="how-step-num">01</div>
              <h4>Design Online</h4>
              <p>
                Select your teeth, gold purity, style, and diamond setting using
                our live builder above.
              </p>
            </div>
            <div className="how-card">
              <div className="how-icon">
                <Package size={20} />
              </div>
              <div className="how-step-num">02</div>
              <h4>Receive Mold Kit &amp; Return</h4>
              <p>
                Take your impression in 5 minutes with our tracked kit—or book
                a fitting at 1 Warstone Lane, Birmingham.
              </p>
            </div>
            <div className="how-card">
              <div className="how-icon">
                <Gem size={20} />
              </div>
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
