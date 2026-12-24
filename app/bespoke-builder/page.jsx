'use client';
import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Check } from 'lucide-react';
import {
  BESPOKE_CATEGORIES,
  BESPOKE_METALS,
  BESPOKE_STYLES,
  STONE_CUTS,
  CARAT_OPTIONS,
  BESPOKE_STONE_TYPES,
  UK_RING_SIZES,
  calculateBespokePrice,
} from '../../src/data/bespoke';
import { useStore } from '../../src/context/StoreContext';
import BespokeLivePreview from '../../src/components/BespokeLivePreview';
import { SiteHeader, SiteFooter } from '../../src/components/SiteChrome';

function ShapeLineIcon({ cutId }) {
  return (
    <svg width="28" height="28" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.2">
      {cutId === 'round' && (
        <>
          <circle cx="18" cy="18" r="12" />
          <polygon points="18,11 23,13 25,18 23,23 18,25 13,23 11,18 13,13" strokeWidth="0.9" />
          <line x1="18" y1="6" x2="18" y2="11" strokeWidth="0.8" />
          <line x1="18" y1="25" x2="18" y2="30" strokeWidth="0.8" />
          <line x1="6" y1="18" x2="11" y2="18" strokeWidth="0.8" />
          <line x1="25" y1="18" x2="30" y2="18" strokeWidth="0.8" />
        </>
      )}
      {cutId === 'princess' && (
        <>
          <rect x="7" y="7" width="22" height="22" rx="1.5" />
          <rect x="12" y="12" width="12" height="12" strokeWidth="0.8" />
          <line x1="7" y1="7" x2="29" y2="29" strokeWidth="0.8" />
          <line x1="29" y1="7" x2="7" y2="29" strokeWidth="0.8" />
        </>
      )}
      {cutId === 'cushion' && (
        <>
          <rect x="7" y="7" width="22" height="22" rx="7" />
          <rect x="12" y="12" width="12" height="12" rx="3" strokeWidth="0.8" />
          <line x1="9" y1="9" x2="13" y2="13" strokeWidth="0.8" />
          <line x1="27" y1="9" x2="23" y2="13" strokeWidth="0.8" />
          <line x1="9" y1="27" x2="13" y2="23" strokeWidth="0.8" />
          <line x1="27" y1="27" x2="23" y2="23" strokeWidth="0.8" />
        </>
      )}
      {cutId === 'oval' && (
        <>
          <ellipse cx="18" cy="18" rx="9" ry="13" />
          <ellipse cx="18" cy="18" rx="4.5" ry="7.5" strokeWidth="0.8" />
          <line x1="9" y1="18" x2="27" y2="18" strokeWidth="0.7" />
          <line x1="18" y1="5" x2="18" y2="31" strokeWidth="0.7" />
        </>
      )}
      {cutId === 'pear' && (
        <>
          <path d="M18 5 C23 13 27 19 27 23 A9 9 0 0 1 9 23 C9 19 13 13 18 5 Z" />
          <path d="M18 11 C20.5 16 22.5 19.5 22.5 22.5 A4.5 4.5 0 0 1 13.5 22.5 C13.5 19.5 15.5 16 18 11 Z" strokeWidth="0.8" />
        </>
      )}
      {cutId === 'emerald' && (
        <>
          <polygon points="12,6 24,6 28,10 28,26 24,30 12,30 8,26 8,10" />
          <rect x="12" y="10" width="12" height="16" strokeWidth="0.8" />
          <line x1="8" y1="10" x2="12" y2="10" strokeWidth="0.8" />
        </>
      )}
      {cutId === 'marquise' && (
        <>
          <path d="M18 4 Q28 18 18 32 Q8 18 18 4 Z" />
          <path d="M18 10 Q23 18 18 26 Q13 18 18 10 Z" strokeWidth="0.8" />
        </>
      )}
    </svg>
  );
}

function BespokeBuilderContent() {
  const searchParams = useSearchParams();
  const { addToCart } = useStore();

  const [categoryId, setCategoryId] = useState('engagement');
  const [metalId, setMetalId] = useState('9ct-white');
  const [styleId, setStyleId] = useState('solitaire');
  const [cutId, setCutId] = useState('round');
  const [caratId, setCaratId] = useState('1.50ct');
  const [stoneTypeId, setStoneTypeId] = useState('lab-diamond');
  const [ringSize, setRingSize] = useState('M');
  const [engraving, setEngraving] = useState('');

  const handleCategoryChange = (newCat) => {
    setCategoryId(newCat);
    const defaultStyle = BESPOKE_STYLES[newCat]?.[0]?.id || 'solitaire';
    const defaultCarat = CARAT_OPTIONS[newCat]?.[1]?.id || CARAT_OPTIONS[newCat]?.[0]?.id;
    setStyleId(defaultStyle);
    if (defaultCarat) setCaratId(defaultCarat);
  };

  useEffect(() => {
    const typeParam = searchParams.get('type');
    if (typeParam && ['engagement', 'wedding', 'earrings'].includes(typeParam)) {
      handleCategoryChange(typeParam);
    }
  }, [searchParams]);

  const pricing = useMemo(
    () =>
      calculateBespokePrice({
        categoryId,
        metalId,
        styleId,
        cutId,
        caratId,
        stoneTypeId,
      }),
    [categoryId, metalId, styleId, cutId, caratId, stoneTypeId]
  );

  const handleAddToCart = () => {
    const isBandPlain = categoryId === 'wedding' && styleId === 'classic-court';
    const sizeOrBack =
      categoryId === 'earrings' ? 'Screw-Back / Post' : `UK Size ${ringSize}`;

    addToCart(
      {
        id: `custom-bespoke-${categoryId}`,
        isCustomGrillz: true,
        styleCode: `22K-BSP-${categoryId.toUpperCase().slice(0, 3)}`,
        title: `Custom ${pricing.category.label.replace('Custom ', '')} — ${pricing.style.label} (${pricing.metal.label})`,
        category: pricing.category.label,
        metal: pricing.metal.label,
        availability: 'Custom Made',
        price: pricing.totalPrice,
        priceLabel: `£${pricing.totalPrice.toLocaleString()} • Custom Made`,
        customSpecs: {
          teethSummary: `${pricing.carat.label} • ${sizeOrBack}`,
          toothCount: 1,
          toothIds: [pricing.style.label],
          metal: pricing.metal.label,
          style:
            categoryId === 'wedding'
              ? pricing.style.label
              : `${pricing.style.label} (${pricing.cut.label} Cut)`,
          finish: sizeOrBack,
          stones: isBandPlain
            ? 'Solid Precious Metal'
            : `${pricing.stoneType.label} (${pricing.carat.label})`,
          moldKit: false,
          rushProduction: false,
          engraving: engraving.trim(),
          leadTime: pricing.leadTime,
        },
      },
      true
    );
  };

  const activeStyles = BESPOKE_STYLES[categoryId] || BESPOKE_STYLES.engagement;
  const activeCarats = CARAT_OPTIONS[categoryId] || CARAT_OPTIONS.engagement;

  return (
    <div className="app-shell">
      <SiteHeader />

      <section className="builder-hero">
        <div className="builder-hero-inner">
          <p className="hero-eyebrow" style={{ color: '#e5c787' }}>
            22 KARATS • BIRMINGHAM JEWELLERY QUARTER
          </p>
          <h1 className="builder-title">
            Custom Engagement Rings, Wedding Bands &amp; Earrings
          </h1>
          <p className="builder-subtitle">
            Configure your bespoke fine jewellery piece in 9ct, 14ct, 18ct Gold
            or Platinum 950, crafted to order at 1 Warstone Lane.
          </p>

          <div
            className="filter-pills"
            style={{ marginTop: '1.5rem' }}
            role="tablist"
            aria-label="Bespoke Jewellery Category"
          >
            {BESPOKE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={categoryId === cat.id}
                className={`filter-pill ${categoryId === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="builder-main">
        <div className="builder-grid">
          {/* LEFT: Sticky Preview */}
          <aside className="builder-preview-col">
            <div className="builder-preview-card">
              <div className="preview-card-top">
                <div>
                  <span className="preview-badge">Bespoke Specification</span>
                  <h2 className="preview-heading">{pricing.category.label}</h2>
                </div>
                <div className="preview-price-box">
                  <span className="preview-price-label">Estimated Total</span>
                  <span className="preview-price-value">
                    £{pricing.totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <BespokeLivePreview
                  categoryId={categoryId}
                  metalId={metalId}
                  styleId={styleId}
                  cutId={cutId}
                  caratId={caratId}
                  stoneTypeId={stoneTypeId}
                />
              </div>

              <div className="preview-specs-list">
                <div className="preview-spec-row">
                  <span>Metal</span>
                  <strong>{pricing.metal.label}</strong>
                </div>
                <div className="preview-spec-row">
                  <span>Design</span>
                  <strong>{pricing.style.label}</strong>
                </div>
                {categoryId !== 'wedding' && (
                  <div className="preview-spec-row">
                    <span>Stone Cut</span>
                    <strong>{pricing.cut.label}</strong>
                  </div>
                )}
                <div className="preview-spec-row">
                  <span>{categoryId === 'wedding' ? 'Band Width' : 'Carat & Stone'}</span>
                  <strong>
                    {pricing.carat.label}
                    {categoryId !== 'wedding' || styleId !== 'classic-court'
                      ? ` • ${pricing.stoneType.label}`
                      : ''}
                  </strong>
                </div>
                {categoryId !== 'earrings' && (
                  <div className="preview-spec-row">
                    <span>Ring Size</span>
                    <strong>UK {ringSize}</strong>
                  </div>
                )}
                <div className="preview-spec-row">
                  <span>Lead Time</span>
                  <strong>{pricing.leadTime}</strong>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT: Step-by-Step Controls */}
          <div className="builder-controls-col">
            {/* Step 1: Shape (for Engagement & Earrings) */}
            {categoryId !== 'wedding' && (
              <section className="builder-step-card">
                <span className="step-eyebrow">Shape</span>
                <h3 className="step-title" style={{ marginBottom: '0.9rem' }}>
                  {pricing.cut.label}
                </h3>
                <div className="shape-tile-grid">
                  {STONE_CUTS.map((cut) => (
                    <button
                      key={cut.id}
                      type="button"
                      className={`shape-tile ${cutId === cut.id ? 'active' : ''}`}
                      onClick={() => setCutId(cut.id)}
                    >
                      <ShapeLineIcon cutId={cut.id} />
                      <span>{cut.label}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Step 2: Metal */}
            <section className="builder-step-card">
              <span className="step-eyebrow">Metal</span>
              <h3 className="step-title" style={{ marginBottom: '0.9rem' }}>
                {pricing.metal.label}
              </h3>
              <div className="metal-tile-grid">
                {BESPOKE_METALS.map((metal) => {
                  const isSelected = metal.id === metalId;
                  return (
                    <button
                      key={metal.id}
                      type="button"
                      className={`metal-tile ${isSelected ? 'active' : ''}`}
                      onClick={() => setMetalId(metal.id)}
                    >
                      <span
                        className="metal-coin"
                        style={{ background: metal.swatch }}
                      >
                        {metal.shortKarat}
                      </span>
                      <span className="metal-tile-label">{metal.shortTone}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3: Setting / Design Style */}
            <section className="builder-step-card">
              <span className="step-eyebrow">Style</span>
              <h3 className="step-title" style={{ marginBottom: '0.9rem' }}>
                {pricing.style.label}
              </h3>
              <div className="style-option-list">
                {activeStyles.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    className={`style-option-row ${
                      style.id === styleId ? 'active' : ''
                    }`}
                    onClick={() => setStyleId(style.id)}
                  >
                    <div>
                      <div className="option-row-title">{style.label}</div>
                      <div className="option-row-sub">{style.subtitle}</div>
                    </div>
                    <span className="option-row-price">
                      {style.addon === 0 ? 'Base' : `+£${style.addon}`}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Step 4: Carat / Band Width & Stone Quality */}
            <section className="builder-step-card">
              <span className="step-eyebrow">
                {categoryId === 'wedding' ? 'Band Width' : 'Carat & Stone'}
              </span>
              <h3 className="step-title" style={{ marginBottom: '0.9rem' }}>
                {categoryId === 'wedding'
                  ? 'Band Width & Diamond Options'
                  : `${pricing.carat.label} • ${pricing.stoneType.label}`}
              </h3>

              <div style={{ marginBottom: '1.1rem' }}>
                <div className="sub-label">
                  {categoryId === 'wedding' ? 'Band Width' : 'Carat Weight'}
                </div>
                <div className="preset-grid">
                  {activeCarats.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`preset-pill ${caratId === c.id ? 'active' : ''}`}
                      onClick={() => setCaratId(c.id)}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {(categoryId !== 'wedding' || styleId !== 'classic-court') && (
                <div>
                  <div className="sub-label">Stone Type</div>
                  <div className="style-option-list">
                    {BESPOKE_STONE_TYPES.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        className={`style-option-row ${
                          stoneTypeId === st.id ? 'active' : ''
                        }`}
                        onClick={() => setStoneTypeId(st.id)}
                      >
                        <div className="option-row-title">{st.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Step 4: Size & Engraving */}
            <section className="builder-step-card">
              <span className="step-eyebrow">Step 4</span>
              <h3 className="step-title" style={{ marginBottom: '0.9rem' }}>
                {categoryId === 'earrings' ? 'Bespoke Notes' : 'UK Ring Size & Engraving'}
              </h3>

              {categoryId !== 'earrings' && (
                <div style={{ marginBottom: '1rem' }}>
                  <div className="sub-label">UK Ring Size</div>
                  <div className="preset-grid">
                    {UK_RING_SIZES.map((size) => (
                      <button
                        key={size}
                        type="button"
                        className={`preset-pill ${ringSize === size ? 'active' : ''}`}
                        onClick={() => setRingSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="bespoke-engraving" className="sub-label">
                  Custom Engraving / Spec Notes (Optional)
                </label>
                <input
                  id="bespoke-engraving"
                  type="text"
                  className="form-field"
                  placeholder="e.g. Inner band date, claw style, screw-back posts..."
                  value={engraving}
                  onChange={(e) => setEngraving(e.target.value)}
                />
              </div>
            </section>

            {/* Step 5: Summary & Add to Cart */}
            <section className="builder-step-card builder-summary-card">
              <div className="step-eyebrow">Step 5 • Live Summary</div>
              <h3 className="step-title" style={{ marginBottom: '1rem' }}>
                Estimated Total: £{pricing.totalPrice.toLocaleString()}
              </h3>

              <div className="summary-breakdown">
                <div className="summary-line">
                  <span>{pricing.metal.label} Mount</span>
                  <span>£{pricing.metalBase.toLocaleString()}</span>
                </div>
                <div className="summary-line">
                  <span>{pricing.style.label}</span>
                  <span>
                    {pricing.styleCost > 0 ? `+£${pricing.styleCost}` : 'Included'}
                  </span>
                </div>
                <div className="summary-line">
                  <span>
                    {pricing.carat.label}
                    {categoryId !== 'wedding' ? ` • ${pricing.cut.label}` : ''}
                  </span>
                  <span>+£{pricing.stoneCost.toLocaleString()}</span>
                </div>
                <div className="summary-line total">
                  <span>Estimated Total</span>
                  <span>£{pricing.totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn-pill-primary"
                style={{ width: '100%', marginTop: '1.15rem' }}
                onClick={handleAddToCart}
              >
                Add Custom {pricing.category.label.replace('Custom ', '')} to Cart — £
                {pricing.totalPrice.toLocaleString()}
              </button>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export default function BespokeBuilderPage() {
  return (
    <Suspense fallback={<div className="app-shell" />}>
      <BespokeBuilderContent />
    </Suspense>
  );
}
