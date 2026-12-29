'use client';
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  RotateCcw,
  ShoppingBag,
  Layers,
  Smile,
  Sparkles,
  Disc,
  Gem,
  SlidersHorizontal,
  ArrowRight,
  Check,
} from 'lucide-react';
import {
  TOP_TEETH,
  BOTTOM_TEETH,
  GRILLZ_PRESETS,
  GRILLZ_SETS,
  METAL_OPTIONS,
  DESIGN_STYLES,
  FINISH_OPTIONS,
  STONE_OPTIONS,
  MOLD_KIT_PRICE_GBP,
  RUSH_PRODUCTION_PRICE_GBP,
  formatToothSummary,
  calculateGrillzPrice,
} from '../../src/data/grillz';
import { LOGO_IMAGE } from '../../src/data/inventory';
import { useStore } from '../../src/context/StoreContext';
import Grillz3DCanvas from '../../src/components/Grillz3DCanvas';

export default function GrillzBuilderPage() {
  const { addToCart, bagItems, setBagOpen } = useStore();

  const [activeTab, setActiveTab] = useState('sets');
  const [setFilter, setSetFilter] = useState('All');
  const [activeSetId, setActiveSetId] = useState('classic-six');

  const [selectedTeeth, setSelectedTeeth] = useState([
    'T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3',
  ]);
  const [metalId, setMetalId] = useState('18ct-yellow');
  const [styleId, setStyleId] = useState('solid-classic');
  const [finishId, setFinishId] = useState('high-polish');
  const [stoneId, setStoneId] = useState('none');
  const [moldKit, setMoldKit] = useState(true);
  const [rushProduction, setRushProduction] = useState(false);
  const [engraving, setEngraving] = useState('');

  const [hoveredToothId, setHoveredToothId] = useState(null);
  const [mirrorSymmetry, setMirrorSymmetry] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const getMirrorToothId = (toothId) => {
    if (toothId.includes('-R')) return toothId.replace('-R', '-L');
    if (toothId.includes('-L')) return toothId.replace('-L', '-R');
    return toothId;
  };

  const toggleTooth = (toothId) => {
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

  const applySet = (setItem) => {
    setActiveSetId(setItem.id);
    setSelectedTeeth(setItem.teeth);
    setMetalId(setItem.metalId);
    setStyleId(setItem.styleId);
    setStoneId(setItem.stoneId);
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

  const selectedSet =
    GRILLZ_SETS.find((s) => s.id === activeSetId) || GRILLZ_SETS[0];
  const selectedFinish =
    FINISH_OPTIONS.find((f) => f.id === finishId) || FINISH_OPTIONS[0];
  const teethSummary = formatToothSummary(selectedTeeth);

  const filteredSets = useMemo(() => {
    if (setFilter === 'All') return GRILLZ_SETS;
    if (setFilter === 'Under £1,000') {
      return GRILLZ_SETS.filter((s) => {
        const calc = calculateGrillzPrice({
          selectedTeeth: s.teeth,
          metalId: s.metalId,
          styleId: s.styleId,
          stoneId: s.stoneId,
          moldKit: false,
          rushProduction: false,
        });
        return calc.totalPrice < 1000;
      });
    }
    return GRILLZ_SETS.filter((s) => s.tag === setFilter);
  }, [setFilter]);

  const handleFinish = () => {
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

  return (
    <div className="kg-studio-shell">
      {/* TOP BAR */}
      <header className="kg-topbar">
        <Link href="/" className="kg-circle-btn" aria-label="Back to Home">
          <ArrowLeft size={18} />
        </Link>

        <Link href="/" className="kg-brand-center" aria-label="22 KARATS Home">
          <img src={LOGO_IMAGE} alt="22 KARATS" className="kg-top-logo" />
        </Link>

        <div className="kg-top-actions">
          <button
            type="button"
            className="kg-filter-pill"
            onClick={() => setAutoRotate((v) => !v)}
            style={{ padding: '0.35rem 0.75rem' }}
          >
            360° Spin: {autoRotate ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className="kg-circle-btn"
            aria-label="Reset 3D View"
            title="Reset 3D Angle"
            onClick={() => setResetSignal((n) => n + 1)}
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            className="kg-circle-btn"
            aria-label="Open Cart"
            onClick={() => setBagOpen(true)}
            style={{ position: 'relative' }}
          >
            <ShoppingBag size={16} />
            {bagItems.length > 0 && (
              <span className="kg-cart-dot">{bagItems.length}</span>
            )}
          </button>
        </div>
      </header>

      {/* CENTER 3D WEBGL STAGE */}
      <main className="kg-stage" style={{ padding: 0, position: 'relative' }}>
        <div style={{ width: '100%', height: '100%', flex: 1, minHeight: '340px' }}>
          <Grillz3DCanvas
            activeSetImage={selectedSet.image}
            selectedTeeth={selectedTeeth}
            metalId={metalId}
            styleId={styleId}
            finishId={finishId}
            stoneId={stoneId}
            autoRotate={autoRotate}
            resetSignal={resetSignal}
            onToggleTooth={toggleTooth}
            onHoverTooth={setHoveredToothId}
          />
        </div>

        <div className="kg-stage-hint" style={{ paddingBottom: '0.5rem' }}>
          {hoveredToothId
            ? `${[...TOP_TEETH, ...BOTTOM_TEETH].find((t) => t.id === hoveredToothId)?.name} — Click to toggle`
            : `Drag to rotate 360° in 3D • Scroll to zoom • Click any tooth • ${teethSummary} • ${pricing.metal.label}`}
        </div>
      </main>

      {/* BOTTOM FLOATING GLASS DOCK */}
      <section className="kg-dock" aria-label="Grillz Customizer Controls">
        {/* TOP TRAY CONTENT BASED ON ACTIVE TAB */}
        <div className="kg-dock-tray">
          {activeTab === 'sets' && (
            <>
              <div className="kg-filter-row">
                {['All', 'Carved', 'Solid', 'Iced', 'Windows', 'Fangs', 'Under £1,000'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`kg-filter-pill ${setFilter === f ? 'active' : ''}`}
                    onClick={() => setSetFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="kg-sets-strip">
                {filteredSets.map((s) => {
                  const calc = calculateGrillzPrice({
                    selectedTeeth: s.teeth,
                    metalId: s.metalId,
                    styleId: s.styleId,
                    stoneId: s.stoneId,
                    moldKit: false,
                    rushProduction: false,
                  });
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`kg-set-card ${activeSetId === s.id ? 'active' : ''}`}
                      onClick={() => applySet(s)}
                    >
                      <div className="kg-set-thumb">
                        <img src={s.image} alt={s.name} />
                      </div>
                      <span className="kg-set-name">{s.name}</span>
                      <span className="kg-set-price">£{calc.totalPrice.toLocaleString()}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === 'teeth' && (
            <div className="kg-panel-row">
              <div className="kg-filter-row">
                {GRILLZ_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="kg-filter-pill"
                    onClick={() => setSelectedTeeth(p.teeth)}
                  >
                    {p.label}
                  </button>
                ))}
                <button
                  type="button"
                  className={`kg-filter-pill ${mirrorSymmetry ? 'active' : ''}`}
                  onClick={() => setMirrorSymmetry((v) => !v)}
                >
                  Mirror L ↔ R: {mirrorSymmetry ? 'ON' : 'OFF'}
                </button>
              </div>
              <div className="kg-teeth-chips">
                {[...TOP_TEETH, ...BOTTOM_TEETH].map((t) => {
                  const active = selectedTeeth.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={`kg-tooth-chip ${active ? 'active' : ''}`}
                      onClick={() => toggleTooth(t.id)}
                    >
                      {t.arch === 'top' ? 'T' : 'B'}·{t.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'style' && (
            <div className="kg-panel-row">
              <div className="kg-filter-row">
                {DESIGN_STYLES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`kg-filter-pill ${styleId === st.id ? 'active' : ''}`}
                    onClick={() => handleStyleChange(st.id)}
                  >
                    {st.label} {st.perToothAddon > 0 ? `(+£${st.perToothAddon}/t)` : ''}
                  </button>
                ))}
              </div>
              <div className="kg-filter-row" style={{ marginTop: '0.55rem' }}>
                <span style={{ fontSize: '0.72rem', color: 'rgba(255,253,248,0.65)', marginRight: '0.35rem' }}>
                  Finish:
                </span>
                {FINISH_OPTIONS.map((fin) => (
                  <button
                    key={fin.id}
                    type="button"
                    className={`kg-filter-pill ${finishId === fin.id ? 'active' : ''}`}
                    onClick={() => setFinishId(fin.id)}
                  >
                    {fin.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'metal' && (
            <div className="kg-sets-strip">
              {METAL_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`kg-metal-pill-card ${metalId === m.id ? 'active' : ''}`}
                  onClick={() => setMetalId(m.id)}
                >
                  <span className="kg-metal-coin" style={{ background: m.swatch }}>
                    {m.karat.replace(' Gold', '')}
                  </span>
                  <span className="kg-set-name">{m.label}</span>
                  <span className="kg-set-price">£{Math.round(55 * m.multiplier)}/tooth</span>
                  {metalId === m.id && <Check size={13} color="#e4d9b1" />}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'stones' && (
            <div className="kg-filter-row">
              {!pricing.style.supportsStones ? (
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,253,248,0.72)' }}>
                  Select <strong>Iced Out</strong>, <strong>Open Face</strong>, or{' '}
                  <strong>Deep Cut</strong> in Style to add VVS diamonds or moissanite.
                </span>
              ) : (
                STONE_OPTIONS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`kg-filter-pill ${stoneId === st.id ? 'active' : ''}`}
                    onClick={() => setStoneId(st.id)}
                  >
                    {st.label} {st.perToothAddon > 0 ? `(+£${st.perToothAddon}/tooth)` : ''}
                  </button>
                ))
              )}
            </div>
          )}

          {activeTab === 'addons' && (
            <div className="kg-addons-row">
              <label className="kg-addon-toggle">
                <input
                  type="checkbox"
                  checked={moldKit}
                  onChange={(e) => setMoldKit(e.target.checked)}
                />
                <span>Mold Kit (+£{MOLD_KIT_PRICE_GBP})</span>
              </label>
              <label className="kg-addon-toggle">
                <input
                  type="checkbox"
                  checked={rushProduction}
                  onChange={(e) => setRushProduction(e.target.checked)}
                />
                <span>Rush Production (+£{RUSH_PRODUCTION_PRICE_GBP})</span>
              </label>
              <input
                type="text"
                className="kg-engraving-input"
                placeholder="Custom engraving or fit notes..."
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
              />
            </div>
          )}
        </div>

        {/* BOTTOM DOCK BAR: TABS | PRICE + FINISH */}
        <div className="kg-dock-bottom">
          <div className="kg-tabs">
            {[
              { id: 'sets', label: 'Sets', Icon: Layers },
              { id: 'teeth', label: 'Teeth', Icon: Smile },
              { id: 'style', label: 'Style', Icon: Sparkles },
              { id: 'metal', label: 'Metal', Icon: Disc },
              { id: 'stones', label: 'Stones', Icon: Gem },
              { id: 'addons', label: 'Extras', Icon: SlidersHorizontal },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className={`kg-tab-btn ${activeTab === id ? 'active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={17} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="kg-finish-group">
            <div className="kg-price-summary">
              <div className="kg-price-main">£{pricing.totalPrice.toLocaleString()}</div>
              <div className="kg-price-sub">
                {teethSummary} • {pricing.leadTime.split(' ')[0]}d
              </div>
            </div>
            <button
              type="button"
              className="kg-finish-btn"
              disabled={selectedTeeth.length === 0}
              onClick={handleFinish}
            >
              <span>FINISH</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
