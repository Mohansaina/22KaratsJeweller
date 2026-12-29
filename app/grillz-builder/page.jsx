'use client';
import React, { useState, useMemo, useRef } from 'react';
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

const SET_3D_TEETH_TOP = {
  'T-R3': { x: 12, y: 23, w: 34, h: 81, arch: 'top' },
  'T-R2': { x: 44, y: 34, w: 39, h: 73, arch: 'top' },
  'T-R1': { x: 82, y: 25, w: 63, h: 90, arch: 'top' },
  'T-L1': { x: 145, y: 25, w: 61, h: 90, arch: 'top' },
  'T-L2': { x: 204, y: 34, w: 38, h: 72, arch: 'top' },
  'T-L3': { x: 238, y: 22, w: 32, h: 79, arch: 'top' },
};

const SET_3D_TEETH_BOTTOM = {
  'B-R3': { x: 12, y: 60, w: 34, h: 81, arch: 'bottom' },
  'B-R2': { x: 44, y: 58, w: 39, h: 73, arch: 'bottom' },
  'B-R1': { x: 82, y: 50, w: 63, h: 90, arch: 'bottom' },
  'B-L1': { x: 145, y: 50, w: 61, h: 90, arch: 'bottom' },
  'B-L2': { x: 204, y: 58, w: 38, h: 72, arch: 'bottom' },
  'B-L3': { x: 238, y: 60, w: 32, h: 79, arch: 'bottom' },
};

export default function GrillzBuilderPage() {
  const { addToCart, bagItems, setBagOpen } = useStore();

  const [activeTab, setActiveTab] = useState('sets'); // 'sets' | 'teeth' | 'style' | 'metal' | 'stones' | 'addons'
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

  // Interactive 3D Orbit / Drag Rotation
  const [orbit, setOrbit] = useState({ rx: 4, ry: -10 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, rx: 4, ry: -10, moved: false });

  const hasBottomSelected = selectedTeeth.some((id) => id.startsWith('B-'));

  const getMirrorToothId = (toothId) => {
    if (toothId.includes('-R')) return toothId.replace('-R', '-L');
    if (toothId.includes('-L')) return toothId.replace('-L', '-R');
    return toothId;
  };

  const toggleTooth = (toothId) => {
    if (dragStartRef.current.moved) return;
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

  const getCrownPath3D = (box, inset = 0) => {
    const x = box.x + inset;
    const y = box.y + inset;
    const w = Math.max(8, box.w - inset * 2);
    const h = Math.max(10, box.h - inset * 2);
    const cx = x + w / 2;
    const r = x + w;
    const b = y + h;
    const dome = Math.min(28, h * 0.34);

    if (box.arch === 'top') {
      return [
        `M ${x + 2} ${y + dome}`,
        `Q ${cx} ${y - dome * 0.45} ${r - 2} ${y + dome}`,
        `C ${r + 1} ${y + h * 0.6} ${r - 2} ${b - 6} ${r - 4} ${b - 2}`,
        `Q ${cx} ${b + 3} ${x + 4} ${b - 2}`,
        `C ${x + 2} ${b - 6} ${x - 1} ${y + h * 0.6} ${x + 2} ${y + dome}`,
        'Z',
      ].join(' ');
    }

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

  const handlePointerDown = (e) => {
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rx: orbit.rx,
      ry: orbit.ry,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true;
    }
    setOrbit({
      rx: Math.max(-22, Math.min(22, dragStartRef.current.rx - dy * 0.14)),
      ry: Math.max(-34, Math.min(34, dragStartRef.current.ry + dx * 0.18)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    setTimeout(() => {
      dragStartRef.current.moved = false;
    }, 30);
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
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTooth(tooth.id);
          }
        }}
        style={{ cursor: isDragging ? 'grabbing' : 'pointer', outline: 'none' }}
      >
        <path
          d={outerPath}
          fill={
            isSelected
              ? 'rgba(255, 255, 255, 0.01)'
              : isHovered
                ? 'rgba(228, 217, 177, 0.25)'
                : 'rgba(5, 5, 7, 0.82)'
          }
          stroke={
            isHovered
              ? '#fffdf8'
              : isSelected
                ? 'rgba(228, 217, 177, 0.42)'
                : 'rgba(228, 217, 177, 0.14)'
          }
          strokeWidth={isHovered ? 1.8 : 0.7}
        />

        {isOpenFace && (
          <path
            d={innerPath}
            fill="rgba(248, 244, 236, 0.92)"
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
            stroke="#050507"
            strokeOpacity={0.85}
            strokeWidth={3.2}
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
          </>
        )}
      </g>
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
            className="kg-circle-btn"
            aria-label="Reset 3D View"
            title="Reset 3D Angle"
            onClick={() => setOrbit({ rx: 4, ry: -10 })}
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

      {/* CENTER 3D ORBIT STAGE */}
      <main
        className="kg-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div
          className={`kg-3d-object ${!isDragging ? 'kg-ambient-3d' : ''}`}
          style={{
            transform: `rotateX(${orbit.rx}deg) rotateY(${orbit.ry}deg)`,
          }}
        >
          <div className="kg-arch-frame">
            <img
              src="/media/grillz-3d-set.jpg"
              alt="22 KARATS 3D Grillz Set"
              draggable={false}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
                filter: getMetalImageFilter(),
                transition: 'filter 0.3s ease',
                userSelect: 'none',
              }}
            />
            <svg
              viewBox="0 0 300 180"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              role="group"
              aria-label="Upper Grillz Teeth"
            >
              {TOP_TEETH.map((t) => renderToothOverlay3D(t, SET_3D_TEETH_TOP))}
            </svg>
          </div>

          {hasBottomSelected && (
            <div className="kg-arch-frame" style={{ marginTop: '-1.5rem' }}>
              <img
                src="/media/grillz-3d-set.jpg"
                alt="22 KARATS 3D Bottom Grillz Set"
                draggable={false}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                  transform: 'scaleY(-1)',
                  filter: getMetalImageFilter(),
                  transition: 'filter 0.3s ease',
                  userSelect: 'none',
                }}
              />
              <svg
                viewBox="0 0 300 180"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                role="group"
                aria-label="Lower Grillz Teeth"
              >
                {BOTTOM_TEETH.map((t) => renderToothOverlay3D(t, SET_3D_TEETH_BOTTOM))}
              </svg>
            </div>
          )}
        </div>

        <div className="kg-stage-hint">
          {hoveredToothId
            ? `${[...TOP_TEETH, ...BOTTOM_TEETH].find((t) => t.id === hoveredToothId)?.name} — Click to toggle`
            : `Drag to rotate 3D • Click any tooth to customize • ${teethSummary} • ${pricing.metal.label}`}
        </div>
      </main>

      {/* BOTTOM FLOATING GLASS DOCK */}
      <section className="kg-dock" aria-label="Grillz Customizer Controls">
        {/* TOP TRAY CONTENT BASED ON ACTIVE TAB */}
        <div className="kg-dock-tray">
          {activeTab === 'sets' && (
            <>
              <div className="kg-filter-row">
                {['All', 'Solid', 'Iced', 'Windows', 'Fangs', 'Under £1,000'].map((f) => (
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
