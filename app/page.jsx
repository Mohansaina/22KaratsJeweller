'use client';
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Heart, X } from 'lucide-react';
import {
  HERO_VIDEO,
  BRAND_INFO,
  SERVICE_PILLARS,
  JEWELRY_ITEMS,
  SHOWCASE_HIGHLIGHTS,
} from '../src/data/inventory';
import { useStore } from '../src/context/StoreContext';
import MediaRenderer from '../src/components/MediaRenderer';
import { SiteHeader, SiteFooter } from '../src/components/SiteChrome';

export default function HomePage() {
  const { wishlist, toggleWishlist, addToCart, setAppointmentOpen } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [grillzStyleFilter, setGrillzStyleFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const grillzItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JEWELRY_ITEMS.filter((item) => {
      if (item.collectionGroup !== 'grillz') return false;
      const matchesStyle =
        grillzStyleFilter === 'All' || item.styleTag === grillzStyleFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.metal.toLowerCase().includes(q) ||
        item.gemstone.toLowerCase().includes(q) ||
        item.styleCode.toLowerCase().includes(q);
      return matchesStyle && matchesQuery;
    });
  }, [grillzStyleFilter, searchQuery]);

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setActiveGalleryIdx(0);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderProductCard = (item) => {
    const isSaved = wishlist.includes(item.id);
    return (
      <article key={item.id} className="product-card">
        <div className="product-media" onClick={() => openQuickView(item)}>
          <MediaRenderer
            mediaType={item.mediaType}
            src={item.image}
            alt={item.title}
          />
          <button
            type="button"
            className={`wishlist-float-btn ${isSaved ? 'saved' : ''}`}
            aria-label={`Save ${item.title}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(item.id);
            }}
          >
            <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <h3 className="product-title" onClick={() => openQuickView(item)}>
          {item.title}
        </h3>
        <p className="product-category">
          {item.styleTag} • {item.metal}
        </p>
        <p className="product-price">{item.priceLabel}</p>
        <button
          type="button"
          className="product-quick-btn"
          onClick={() => openQuickView(item)}
        >
          View &amp; Add to Cart
        </button>
      </article>
    );
  };

  const activeMedia =
    selectedProduct?.gallery?.[activeGalleryIdx] || {
      type: selectedProduct?.mediaType || 'image',
      src: selectedProduct?.image,
    };

  return (
    <div className="app-shell">
      <SiteHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* ==================== HERO VIDEO SECTION ==================== */}
      <section id="top" className="hero-section hero-editorial">
        <video
          className="hero-video"
          src={HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-overlay" />
        <div className="hero-content hero-editorial-content">
          <p className="hero-italic-eyebrow">Jewellery Quarter, Birmingham</p>
          <h1 className="hero-brand-title">22 KARATS</h1>
          <p className="hero-italic-subtitle">
            Custom Grillz &amp; Bespoke Jewellery Atelier
          </p>

          <div className="hero-cta-grid">
            <Link href="/grillz-builder" className="hero-grid-btn primary">
              Build Your Custom Grillz
            </Link>
            <Link
              href="/bespoke-builder?type=engagement"
              className="hero-grid-btn"
            >
              Build Engagement Ring
            </Link>
            <Link
              href="/bespoke-builder?type=wedding"
              className="hero-grid-btn"
            >
              Custom Wedding Bands
            </Link>
            <Link
              href="/bespoke-builder?type=earrings"
              className="hero-grid-btn"
            >
              Custom Earrings
            </Link>
            <button
              type="button"
              className="hero-grid-btn"
              onClick={() => scrollToSection('grillz-collection')}
            >
              Grillz Gallery
            </button>
            <button
              type="button"
              className="hero-grid-btn"
              onClick={() => setAppointmentOpen(true)}
            >
              1 Warstone Lane Fitting
            </button>
          </div>
        </div>
      </section>

      {/* ==================== CUSTOM GRILLZ FEATURE BANNER ==================== */}
      <section className="grillz-banner-section">
        <div className="grillz-banner-inner">
          <div className="grillz-banner-content">
            <p className="hero-eyebrow" style={{ color: '#e5c787', marginBottom: '0.6rem' }}>
              Bespoke Grillz Configurator
            </p>
            <h2 className="section-serif-heading" style={{ color: '#f4ede2' }}>
              Build Your Custom Grillz Online
            </h2>
            <p>
              Select individual top or bottom teeth on our interactive dental
              diagram, pick from 9ct, 14ct, 18ct &amp; 22ct Yellow, White or
              Rose Gold, choose Solid, Open Face, Deep Cut, or VVS Bust-Down
              settings, and see live pricing immediately.
            </p>
            <div className="grillz-banner-actions">
              <Link href="/grillz-builder" className="btn-pill-primary">
                Launch Custom Grillz Builder
              </Link>
              <button
                type="button"
                className="btn-pill-outline-light"
                onClick={() => setAppointmentOpen(true)}
              >
                Book Birmingham Fitting
              </button>
            </div>
          </div>

          <div className="grillz-banner-preview">
            <div className="product-grid grillz-two-col">
              {JEWELRY_ITEMS.filter((i) => i.collectionGroup === 'grillz')
                .slice(0, 2)
                .map(renderProductCard)}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CUSTOM GRILLZ GALLERY ==================== */}
      <section id="grillz-collection" className="collection-section">
        <div className="collection-container">
          <div className="collection-header">
            <div>
              <p className="hero-eyebrow" style={{ color: '#e5c787' }}>
                Handcrafted to Your Mould
              </p>
              <h2 className="section-serif-heading">Custom Grillz Gallery</h2>
            </div>
            <div className="filter-pills">
              {['All', 'Open Face', 'Iced Out', 'Cutout'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`filter-pill ${
                    grillzStyleFilter === tag ? 'active' : ''
                  }`}
                  onClick={() => setGrillzStyleFilter(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {grillzItems.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#b6ada0', padding: '2rem 0' }}>
              No custom grillz matched your search.
            </p>
          ) : (
            <div className="product-grid">
              {grillzItems.map(renderProductCard)}
            </div>
          )}

          <div className="collection-footer-cta">
            <Link href="/grillz-builder" className="btn-pill-primary">
              Configure Your Own Set
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== CUSTOM ENGAGEMENT, WEDDING & EARRINGS ==================== */}
      <section id="bespoke-fine" className="experiences-section">
        <div className="experiences-container">
          <div className="experiences-header">
            <p className="hero-eyebrow" style={{ color: '#e5c787' }}>
              Bespoke Fine Jewellery
            </p>
            <h2 className="section-serif-heading">
              Custom Engagement Rings, Wedding Bands &amp; Earrings
            </h2>
          </div>

          <div className="experiences-grid">
            <div className="experience-card">
              <div className="experience-media">
                <MediaRenderer
                  mediaType="image"
                  src="/media/engagement-ring-hero.jpg"
                  alt="Custom Engagement Rings"
                />
                <span className="experience-eyebrow">Custom Made</span>
              </div>
              <div className="experience-body">
                <h3>Engagement Rings</h3>
                <p>
                  Choose your diamond cut, carat weight, 9ct/14ct/18ct gold or
                  Platinum 950, and bespoke setting style.
                </p>
                <Link href="/bespoke-builder?type=engagement" className="experience-cta">
                  <span>Customize Engagement Ring</span>
                </Link>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-media">
                <MediaRenderer
                  mediaType="image"
                  src="/22karats/756609845_17895985704557179_2477068089026735004_n.jpg"
                  alt="Custom Wedding Bands"
                />
                <span className="experience-eyebrow">Custom Made</span>
              </div>
              <div className="experience-body">
                <h3>Wedding Bands</h3>
                <p>
                  Full eternity, half eternity, or classic court bands tailored
                  to your exact width, metal, and UK size.
                </p>
                <Link href="/bespoke-builder?type=wedding" className="experience-cta">
                  <span>Customize Wedding Band</span>
                </Link>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-media">
                <MediaRenderer
                  mediaType="image"
                  src="/humpimages/855110226_122212664498455623_242799398852865322_n.jpg"
                  alt="Custom Earrings"
                />
                <span className="experience-eyebrow">Custom Made</span>
              </div>
              <div className="experience-body">
                <h3>Custom Earrings</h3>
                <p>
                  Bespoke diamond studs, halo studs, and huggie hoops crafted
                  with natural, lab-grown, or moissanite stones.
                </p>
                <Link href="/bespoke-builder?type=earrings" className="experience-cta">
                  <span>Customize Earrings</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HOW CUSTOM GRILLZ WORK ==================== */}
      <section id="how-it-works" className="how-it-works-strip">
        <div className="how-it-works-inner">
          <div className="how-header">
            <p className="hero-eyebrow" style={{ color: '#e5c787' }}>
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
                our live Custom Grillz Builder.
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

      {/* ==================== 50/50 SPLIT SHOWROOM & BESPOKE ==================== */}
      <section id="buy-sell-trade" className="split-section">
        <div className="split-container">
          <div className="split-left">
            <h2 className="section-serif-heading">
              1 Warstone Lane • Jewellery Quarter
            </h2>
            <p>
              Every set of <strong>22 KARATS</strong> custom grillz is cast,
              hand-finished, and fitted in Birmingham’s Jewellery Quarter—from
              clean 9ct, 14ct, 18ct &amp; 22ct gold open-face caps to full VVS
              bust-down sets.
            </p>
            <p>
              Visit our showroom at <strong>1 Warstone Lane</strong> for an
              in-person dental impression or DM{' '}
              <strong>{BRAND_INFO.instagramHandle}</strong> to start your
              custom build.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link href="/grillz-builder" className="btn-pill-primary">
                Start Custom Build
              </Link>
              <button
                type="button"
                className="btn-pill-outline-light"
                onClick={() => setAppointmentOpen(true)}
              >
                Book Fitting
              </button>
            </div>
          </div>
          <div className="split-right">
            <img
              src="/22karats/542571208_17847616800557179_6162949729067637278_n.jpg"
              alt="22 KARATS Bespoke 6-Tooth Rose Gold & Iced Canine Grillz"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ==================== SERVICE PILLARS ==================== */}
      <section id="services" className="heritage-section">
        <div className="heritage-container">
          <div className="heritage-header">
            <h2 className="section-serif-heading">The 22 KARATS Standard</h2>
            <p className="heritage-sub">
              Custom Grillz Specialist • 1 Warstone Lane, Birmingham
            </p>
          </div>
          <div className="heritage-grid">
            {SERVICE_PILLARS.map((pillar) => (
              <article key={pillar.id} className="heritage-card">
                <div className="heritage-media">
                  <img
                    src={pillar.image}
                    alt={`${pillar.badge} — ${pillar.title}`}
                    loading="lazy"
                  />
                </div>
                <div className="heritage-body">
                  <div className="heritage-year">{pillar.badge}</div>
                  <h3 className="heritage-title">{pillar.title}</h3>
                  <p className="heritage-caption">{pillar.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CURATED SHOWCASE ==================== */}
      <section className="reels-section">
        <div className="reels-container">
          <div className="reels-header">
            <h2 className="section-serif-heading">Featured From Instagram</h2>
            <p className="reels-sub">
              Follow {BRAND_INFO.instagramHandle} • {BRAND_INFO.stats}
            </p>
          </div>
          <div className="reels-grid">
            {SHOWCASE_HIGHLIGHTS.map((item) => (
              <div key={item.id} className="reel-card">
                <MediaRenderer
                  mediaType={item.mediaType}
                  src={item.image}
                  alt={item.title}
                />
                <div className="reel-caption">
                  <span>{item.subtitle}</span>
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />

      {/* ==================== PRODUCT QUICK-VIEW MODAL ==================== */}
      {selectedProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              <X size={18} />
            </button>

            <div className="quickview-grid">
              <div>
                <MediaRenderer
                  mediaType={activeMedia.type}
                  src={activeMedia.src}
                  alt={selectedProduct.title}
                  controls={activeMedia.type === 'video'}
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    borderRadius: '6px',
                    backgroundColor: '#111111',
                  }}
                />
                {selectedProduct.gallery &&
                  selectedProduct.gallery.length > 1 && (
                    <div
                      style={{
                        display: 'flex',
                        gap: '0.5rem',
                        marginTop: '0.65rem',
                      }}
                    >
                      {selectedProduct.gallery.map((thumb, idx) => (
                        <button
                          key={thumb.src}
                          type="button"
                          onClick={() => setActiveGalleryIdx(idx)}
                          style={{
                            width: '56px',
                            height: '56px',
                            padding: 0,
                            borderRadius: '4px',
                            overflow: 'hidden',
                            border:
                              idx === activeGalleryIdx
                                ? '2px solid #cfa75e'
                                : '1px solid rgba(207, 167, 94, 0.35)',
                            cursor: 'pointer',
                            backgroundColor: '#111111',
                          }}
                        >
                          {thumb.type === 'video' ? (
                            <video
                              src={thumb.src}
                              muted
                              playsInline
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                              }}
                            />
                          ) : (
                            <img
                              src={thumb.src}
                              alt={`${selectedProduct.title} view ${idx + 1}`}
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                              }}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
              </div>

              <div>
                <p
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#b6ada0',
                    marginBottom: '0.4rem',
                  }}
                >
                  {selectedProduct.category} • {selectedProduct.styleCode} •{' '}
                  {selectedProduct.availability}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    fontWeight: 500,
                    lineHeight: 1.15,
                    marginBottom: '0.75rem',
                  }}
                >
                  {selectedProduct.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.92rem',
                    lineHeight: 1.7,
                    marginBottom: '1rem',
                  }}
                >
                  {selectedProduct.description}
                </p>

                <div
                  style={{
                    borderTop: '1px solid rgba(207, 167, 94, 0.25)',
                    borderBottom: '1px solid rgba(207, 167, 94, 0.25)',
                    padding: '0.85rem 0',
                    marginBottom: '1.25rem',
                    fontSize: '0.84rem',
                    display: 'grid',
                    gap: '0.4rem',
                  }}
                >
                  <div>
                    <strong>Metal &amp; Purity:</strong> {selectedProduct.metal}
                  </div>
                  <div>
                    <strong>Detail &amp; Stones:</strong>{' '}
                    {selectedProduct.gemstone}
                  </div>
                  <div>
                    <strong>Price:</strong> {selectedProduct.priceLabel}
                  </div>
                  <div>
                    <strong>Showroom:</strong> 1 Warstone Lane, Jewellery
                    Quarter, Birmingham
                  </div>
                </div>

                <div
                  style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
                >
                  <button
                    type="button"
                    className="btn-pill-primary"
                    onClick={() => addToCart(selectedProduct)}
                  >
                    Add to Cart
                  </button>
                  <Link
                    href="/grillz-builder"
                    className="product-quick-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.8rem 1.5rem',
                    }}
                  >
                    Customize in Builder
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
