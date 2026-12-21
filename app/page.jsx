'use client';
import React, { useState, useEffect, useMemo } from 'react';
import {
  Home,
  MapPin,
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Mail,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  HERO_VIDEO,
  LOGO_IMAGE,
  BRAND_INFO,
  SERVICE_PILLARS,
  JEWELRY_ITEMS,
  STYLE_CATEGORIES,
  SHOWCASE_HIGHLIGHTS,
} from '../src/data/inventory';

function MediaRenderer({
  mediaType,
  src,
  alt,
  className = '',
  style = undefined,
  controls = false,
}) {
  if (mediaType === 'video') {
    return (
      <video
        src={src}
        className={className}
        style={style}
        autoPlay
        loop
        muted
        playsInline
        controls={controls}
      />
    );
  }
  return <img src={src} alt={alt} className={className} style={style} loading="lazy" />;
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [activeCategory, setActiveCategory] = useState('All');
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [showAllPieces, setShowAllPieces] = useState(false);

  const [wishlist, setWishlist] = useState([]);
  const [bagItems, setBagItems] = useState([]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [vipEmail, setVipEmail] = useState('');
  const [vipSubmitted, setVipSubmitted] = useState(false);
  const [formNotice, setFormNotice] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProducts = useMemo(() => {
    return JEWELRY_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.gemstone.toLowerCase().includes(q) ||
        item.metal.toLowerCase().includes(q) ||
        item.styleCode.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const visibleProducts = useMemo(() => {
    if (showAllPieces || filteredProducts.length <= 4) {
      return filteredProducts;
    }
    const list = [];
    for (let i = 0; i < 4; i += 1) {
      list.push(filteredProducts[(carouselOffset + i) % filteredProducts.length]);
    }
    return list;
  }, [filteredProducts, carouselOffset, showAllPieces]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCarouselOffset(0);
  };

  const scrollToSection = (id, categoryFilter = null) => {
    if (categoryFilter) {
      if (categoryFilter === 'Custom') {
        setAppointmentOpen(true);
        setMobileMenuOpen(false);
        return;
      }
      handleCategoryChange(categoryFilter);
    }
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToInquiryBag = (product) => {
    setBagItems((prev) =>
      prev.some((p) => p.id === product.id) ? prev : [...prev, product]
    );
    setFormNotice(`Added "${product.title}" to your Inquiry Tray.`);
    setTimeout(() => setFormNotice(''), 3200);
  };

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setActiveGalleryIdx(0);
  };

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    setFormNotice(
      'Thank you! 22 KARATS Birmingham will reply shortly via Instagram DM or your contact details.'
    );
    setAppointmentOpen(false);
    setTimeout(() => setFormNotice(''), 4200);
  };

  const handleVipSubmit = (e) => {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    setVipSubmitted(true);
    setVipEmail('');
  };

  const activeMedia =
    selectedProduct?.gallery?.[activeGalleryIdx] || {
      type: selectedProduct?.mediaType || 'image',
      src: selectedProduct?.image,
    };

  return (
    <div className="app-shell">
      {/* ==================== TOP ANNOUNCEMENT & HEADER ==================== */}
      <div className="top-announcement">
        22 KARATS | JEWELLERY &amp; GRILLZ • 1 WARSTONE LANE, JEWELLERY QUARTER, BIRMINGHAM •{' '}
        {BRAND_INFO.tagline}
      </div>

      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          {/* Left Tools */}
          <div className="header-left-tools">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={21} />
            </button>
            <button
              type="button"
              className="header-action-pill"
              aria-label="Home"
              onClick={() => scrollToSection('top')}
            >
              <Home size={17} />
              <span className="header-btn-label">Home</span>
            </button>
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="22 KARATS Location & Instagram"
              title="1 Warstone Lane, Jewellery Quarter, Birmingham • @22.karats"
            >
              <MapPin size={19} />
            </a>
            <button
              type="button"
              className="icon-btn"
              aria-label="Search jewellery & grillz"
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <Search size={19} />
            </button>
          </div>

          {/* Center Navigation + Centered Logo */}
          <nav className="desktop-nav-center" aria-label="Primary navigation">
            <div className="nav-group">
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('top')}
              >
                HOME
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'All')}
              >
                INVENTORY
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Grillz')}
              >
                GRILLZ
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Watches')}
              >
                WATCHES
              </button>
            </div>

            <a
              href="#top"
              className="logo-link"
              aria-label="22 KARATS Home"
            >
              <img
                src={LOGO_IMAGE}
                alt="22 KARATS Jewellery & Grillz"
                className="logo-img"
              />
            </a>

            <div className="nav-group">
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Rings')}
              >
                RINGS
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('services')}
              >
                SERVICES
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('buy-sell-trade')}
              >
                BUY • SELL • TRADE
              </button>
            </div>
          </nav>

          {/* Right Tools */}
          <div className="header-right-tools">
            <button
              type="button"
              className="icon-btn"
              aria-label="Book Consultation or Custom Quote"
              onClick={() => setAppointmentOpen(true)}
            >
              <User size={19} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Saved pieces"
              onClick={() => scrollToSection('collection', 'All')}
            >
              <Heart size={19} />
              {wishlist.length > 0 && (
                <span className="badge-count">{wishlist.length}</span>
              )}
            </button>
            <button
              type="button"
              className="header-action-pill"
              aria-label="Cart"
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag size={17} />
              <span className="header-btn-label">Cart</span>
              <span className="badge-count">{bagItems.length}</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="search-dropdown">
            <div className="search-dropdown-inner">
              <Search size={17} color="#1e1e1e" />
              <input
                type="text"
                className="search-input"
                placeholder="Search grillz, iced watches, bespoke rings, clover bracelets..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAllPieces(true);
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Toast Notification */}
      {formNotice && (
        <div
          style={{
            position: 'fixed',
            bottom: '1.25rem',
            right: '1.25rem',
            zIndex: 250,
            backgroundColor: '#1e1e1e',
            color: '#f4ede2',
            padding: '0.85rem 1.25rem',
            borderRadius: '6px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.28)',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: '1px solid #cfa75e',
          }}
        >
          <Check size={16} />
          <span>{formNotice}</span>
        </div>
      )}

      {/* ==================== HERO VIDEO SECTION ==================== */}
      <section id="top" className="hero-section">
        <video
          className="hero-video"
          src={HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">
            22 KARATS • JEWELLERY QUARTER, BIRMINGHAM
          </p>
          <h1 className="hero-title">
            Grillz &amp; Bespoke Jewellery Specialist
          </h1>
          <p className="hero-subtitle">
            Buy • Sell • Trade • Manufacture — 1 Warstone Lane, Birmingham, UK
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn-pill-primary"
              onClick={() => scrollToSection('collection')}
            >
              Explore Inventory
            </button>
            <button
              type="button"
              className="btn-pill-outline-light"
              onClick={() => setAppointmentOpen(true)}
            >
              Book Custom Grillz
            </button>
          </div>
        </div>
      </section>

      {/* ==================== BRAND STORY BAND ==================== */}
      <section id="story" className="story-band">
        <div className="story-inner">
          <h2 className="section-serif-heading">
            Jewellery Quarter’s Grillz &amp; Bespoke Specialists
          </h2>
          <p className="story-text">
            Located at <strong>1 Warstone Lane, Jewellery Quarter, Birmingham</strong>,{' '}
            <strong>22 KARATS</strong> specialises in precision-fitted custom
            grillz, VVS diamond setting, luxury timepieces, and fine bespoke
            jewellery crafted to order.
          </p>
          <p className="story-text">
            Whether you are looking to <strong>Buy, Sell, Trade, or Manufacture</strong>{' '}
            a one-of-one piece, visit our Birmingham showroom or DM{' '}
            <strong>{BRAND_INFO.instagramHandle}</strong>.{' '}
            <em>{BRAND_INFO.disclaimer}</em>
          </p>
        </div>
      </section>

      {/* ==================== FEATURED INVENTORY ==================== */}
      <section id="collection" className="collection-section">
        <div className="collection-container">
          <div className="collection-header">
            <h2 className="section-serif-heading">Curated Inventory</h2>
            <div className="filter-pills">
              {['All', 'Grillz', 'Watches', 'Rings', 'Bracelets & Custom'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-pill ${
                      activeCategory === cat ? 'active' : ''
                    }`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <p
              style={{
                textAlign: 'center',
                color: '#5a544a',
                padding: '2rem 0',
              }}
            >
              No pieces matched &ldquo;{searchQuery}&rdquo;. Try clearing your
              search.
            </p>
          ) : (
            <div className="carousel-wrapper">
              {!showAllPieces && filteredProducts.length > 4 && (
                <>
                  <button
                    type="button"
                    className="carousel-arrow prev"
                    aria-label="Previous pieces"
                    onClick={() =>
                      setCarouselOffset(
                        (prev) =>
                          (prev - 1 + filteredProducts.length) %
                          filteredProducts.length
                      )
                    }
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="carousel-arrow next"
                    aria-label="Next pieces"
                    onClick={() =>
                      setCarouselOffset(
                        (prev) => (prev + 1) % filteredProducts.length
                      )
                    }
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              <div className="product-grid">
                {visibleProducts.map((item) => {
                  const isSaved = wishlist.includes(item.id);
                  return (
                    <article key={item.id} className="product-card">
                      <div
                        className="product-media"
                        onClick={() => openQuickView(item)}
                      >
                        <MediaRenderer
                          mediaType={item.mediaType}
                          src={item.image}
                          alt={item.title}
                        />
                        <span className="style-tag">{item.styleCode}</span>
                        <button
                          type="button"
                          className={`wishlist-float-btn ${
                            isSaved ? 'saved' : ''
                          }`}
                          aria-label={`Save ${item.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(item.id);
                          }}
                        >
                          <Heart
                            size={16}
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <h3
                        className="product-title"
                        onClick={() => openQuickView(item)}
                      >
                        {item.title}
                      </h3>
                      <p className="product-category">
                        {item.category} • {item.metal}
                      </p>
                      <p className="product-price">{item.priceLabel}</p>
                      <button
                        type="button"
                        className="product-quick-btn"
                        onClick={() => openQuickView(item)}
                      >
                        View &amp; Enquire
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {filteredProducts.length > 4 && (
            <div className="collection-footer-cta">
              <button
                type="button"
                className="btn-pill-primary"
                onClick={() => setShowAllPieces((prev) => !prev)}
              >
                {showAllPieces
                  ? 'Show Featured 4'
                  : `View All ${filteredProducts.length} Pieces`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==================== SHOP BY CATEGORY BAND ==================== */}
      <section className="style-band">
        <h2 className="section-serif-heading">Shop By Specialty</h2>
        <div className="style-grid">
          {STYLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="style-card"
              onClick={() => scrollToSection('collection', cat.id)}
            >
              <MediaRenderer
                mediaType={cat.mediaType}
                src={cat.image}
                alt={cat.label}
              />
              <div className="style-card-overlay">
                <span className="style-card-label">{cat.label}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== 50/50 SPLIT BUY / SELL / TRADE / MANUFACTURE ==================== */}
      <section id="buy-sell-trade" className="split-section">
        <div className="split-container">
          <div className="split-left">
            <h2 className="section-serif-heading">
              Buy • Sell • Trade • Manufacture
            </h2>
            <p>
              From custom-moulded 18ct &amp; 22ct gold grillz and VVS bust-down
              watches to bespoke engagement rings, <strong>22 KARATS</strong>{' '}
              handles every stage from CAD design to final stone setting in
              Birmingham’s Jewellery Quarter.
            </p>
            <p>
              Looking to sell or part-exchange your timepiece or gold? Visit{' '}
              <strong>1 Warstone Lane</strong> or message{' '}
              <strong>{BRAND_INFO.instagramHandle}</strong> for a fast, fair
              valuation. <em>{BRAND_INFO.disclaimer}</em>
            </p>
            <button
              type="button"
              className="btn-pill-outline-light"
              onClick={() => setAppointmentOpen(true)}
            >
              Enquire or Book Showroom Visit
            </button>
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
              Grillz • Bespoke Jewellery Specialist • 1 Warstone Lane,
              Birmingham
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

      {/* ==================== FOOTER ==================== */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Showroom</h4>
            <ul>
              <li>{BRAND_INFO.location}</li>
              <li>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram: {BRAND_INFO.instagramHandle}
                </a>
              </li>
              <li>{BRAND_INFO.stats}</li>
              <li>{BRAND_INFO.disclaimer}</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Specialties</h4>
            <ul>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Grillz')}
                >
                  Custom Fitted Grillz
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Watches')}
                >
                  Luxury &amp; Iced Watches
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Rings')}
                >
                  Bespoke Diamond Rings
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Bracelets & Custom')}
                >
                  Bracelets &amp; Chains
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#buy-sell-trade">Buy Gold &amp; Watches</a>
              </li>
              <li>
                <a href="#buy-sell-trade">Sell &amp; Part-Exchange</a>
              </li>
              <li>
                <a href="#services">Bespoke Manufacture</a>
              </li>
              <li>
                <button
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    padding: 0,
                    fontSize: 'inherit',
                  }}
                  onClick={() => setAppointmentOpen(true)}
                >
                  Book Consultation
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>22 KARATS</h4>
            <ul>
              <li>1 Warstone Lane</li>
              <li>Jewellery Quarter</li>
              <li>Birmingham, United Kingdom</li>
              <li>Buy | Sell | Trade | Manufacture</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>VIP Drop List</h4>
            <form className="vip-form" onSubmit={handleVipSubmit}>
              <input
                type="email"
                placeholder="Enter your email"
                value={vipEmail}
                onChange={(e) => setVipEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe">
                <Mail size={18} />
              </button>
            </form>
            {vipSubmitted && (
              <p style={{ color: '#e5c787', marginBottom: '1rem' }}>
                You’re on the 22 KARATS VIP list for new drops &amp; bespoke
                slots.
              </p>
            )}
            <h4>Follow us</h4>
            <div className="social-row">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
                aria-label="Instagram"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <button
                type="button"
                className="social-pill"
                style={{ border: 'none', cursor: 'pointer' }}
                aria-label="Send Enquiry"
                onClick={() => setAppointmentOpen(true)}
              >
                <Sparkles size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 22 KARATS | Jewellery &amp; Grillz • {BRAND_INFO.shortLocation}
          </span>
          <span>{BRAND_INFO.disclaimer}</span>
        </div>
      </footer>

      {/* ==================== MOBILE NAVIGATION DRAWER ==================== */}
      {mobileMenuOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile Navigation"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <img
                src={LOGO_IMAGE}
                alt="22 KARATS"
                style={{
                  height: '54px',
                  width: '54px',
                  borderRadius: '50%',
                  border: '2px solid #cfa75e',
                  objectFit: 'cover',
                }}
              />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              <button
                type="button"
                onClick={() => scrollToSection('top')}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'All')}
              >
                All Inventory
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Grillz')}
              >
                Custom Grillz
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Watches')}
              >
                Watches
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Rings')}
              >
                Bespoke Rings
              </button>
              <button
                type="button"
                onClick={() =>
                  scrollToSection('collection', 'Bracelets & Custom')
                }
              >
                Bracelets &amp; Custom
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('buy-sell-trade')}
              >
                Buy • Sell • Trade • Manufacture
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAppointmentOpen(true);
                }}
              >
                Book Showroom / Custom Quote
              </button>
            </div>
          </aside>
        </div>
      )}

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
                                : '1px solid #e2d8c7',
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
                    color: '#5a544a',
                    marginBottom: '0.4rem',
                  }}
                >
                  {selectedProduct.category} • {selectedProduct.styleCode}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    fontWeight: 500,
                    color: '#1e1e1e',
                    lineHeight: 1.15,
                    marginBottom: '0.75rem',
                  }}
                >
                  {selectedProduct.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#181818',
                    lineHeight: 1.7,
                    marginBottom: '1rem',
                  }}
                >
                  {selectedProduct.description}
                </p>

                <div
                  style={{
                    borderTop: '1px solid #e2d8c7',
                    borderBottom: '1px solid #e2d8c7',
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
                    onClick={() => addToInquiryBag(selectedProduct)}
                  >
                    Add to Cart
                  </button>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="product-quick-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.8rem 1.5rem',
                    }}
                  >
                    DM {BRAND_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ENQUIRY / CONSULTATION MODAL ==================== */}
      {appointmentOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setAppointmentOpen(false)}
        >
          <div
            className="modal-card"
            style={{ maxWidth: '540px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setAppointmentOpen(false)}
              aria-label="Close enquiry form"
            >
              <X size={18} />
            </button>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                color: '#1e1e1e',
                marginBottom: '0.4rem',
              }}
            >
              Enquire with 22 KARATS
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#5a544a' }}>
              Book a dental mould fitting at 1 Warstone Lane, Jewellery
              Quarter, Birmingham, or enquire about buying, selling, trading, or
              custom manufacturing—or DM {BRAND_INFO.instagramHandle}.
            </p>
            <form className="form-stack" onSubmit={handleAppointmentSubmit}>
              <input
                type="text"
                className="form-field"
                placeholder="Your Full Name"
                required
              />
              <input
                type="text"
                className="form-field"
                placeholder="Instagram Handle or Phone Number"
                required
              />
              <select className="form-field" defaultValue="Custom Grillz">
                <option value="Custom Grillz">Custom Grillz Fitting</option>
                <option value="Inventory">Inventory Piece Enquiry</option>
                <option value="Buy / Sell / Trade">
                  Buy • Sell • Trade Valuation
                </option>
                <option value="Bespoke Manufacture">
                  Bespoke Jewellery Manufacture
                </option>
              </select>
              <textarea
                rows={3}
                className="form-field"
                placeholder="Tell us the style code, tooth count (e.g. 6-on-6), karat (9ct/18ct/22ct), or bespoke idea..."
              />
              <button type="submit" className="btn-pill-primary">
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== INQUIRY BAG MODAL ==================== */}
      {bagOpen && (
        <div className="modal-backdrop" onClick={() => setBagOpen(false)}>
          <div
            className="modal-card"
            style={{ maxWidth: '520px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setBagOpen(false)}
              aria-label="Close inquiry bag"
            >
              <X size={18} />
            </button>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.9rem',
                color: '#1e1e1e',
                marginBottom: '0.75rem',
              }}
            >
              Your Cart ({bagItems.length})
            </h3>
            {bagItems.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: '#5a544a' }}>
                Your cart is currently empty. Select any grillz, watch,
                ring, or bracelet to add it and request a quote or showroom
                viewing at 1 Warstone Lane.
              </p>
            ) : (
              <div style={{ display: 'grid', gap: '0.85rem' }}>
                {bagItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      paddingBottom: '0.75rem',
                      borderBottom: '1px solid #e2d8c7',
                    }}
                  >
                    <MediaRenderer
                      mediaType={item.mediaType}
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '56px',
                        height: '56px',
                        objectFit: 'cover',
                        borderRadius: '4px',
                        backgroundColor: '#111111',
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#5a544a' }}>
                        {item.styleCode} • {item.metal}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() =>
                        setBagItems((prev) =>
                          prev.filter((p) => p.id !== item.id)
                        )
                      }
                      aria-label="Remove item"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn-pill-primary"
                  onClick={() => {
                    setBagOpen(false);
                    setAppointmentOpen(true);
                  }}
                >
                  Request Quote for Selected Pieces
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
