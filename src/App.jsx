import React, { useState, useEffect, useMemo } from 'react';
import {
  Phone,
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
  JEWELRY_ITEMS,
  STYLE_CATEGORIES,
  REEL_VIDEOS,
} from './data/inventory';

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
      'Thank you! Our NYC concierge will reach out shortly via DM or phone.'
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

  return (
    <div className="app-shell">
      {/* ==================== TOP BAR & HEADER ==================== */}
      <div className="top-announcement">
        JSA JEWELRY | NYC • Fine Jewelry &amp; Custom Designs • DM{' '}
        {BRAND_INFO.instagramHandle} or Call {BRAND_INFO.phone}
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
            <a
              href={BRAND_INFO.phoneHref}
              className="icon-btn"
              aria-label="Call JSA Jewelry NYC"
              title={BRAND_INFO.phone}
            >
              <Phone size={19} />
            </a>
            <button
              type="button"
              className="icon-btn"
              aria-label="Search jewelry"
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
                onClick={() => scrollToSection('collection', 'All')}
              >
                NEW ARRIVALS
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Rings')}
              >
                ENGAGEMENT
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Earrings')}
              >
                EARRINGS
              </button>
            </div>

            <a href="#top" className="logo-link" aria-label="JSA Jewelry NYC Home">
              <img
                src={LOGO_IMAGE}
                alt="JSA Jewelry NYC"
                className="logo-img"
              />
            </a>

            <div className="nav-group">
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Bracelets')}
              >
                BRACELETS
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('custom-design')}
              >
                CUSTOM DESIGN
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('story')}
              >
                ABOUT
              </button>
            </div>
          </nav>

          {/* Right Tools */}
          <div className="header-right-tools">
            <button
              type="button"
              className="icon-btn"
              aria-label="Book Private Appointment"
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
              className="icon-btn"
              aria-label="Inquiry Bag"
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag size={19} />
              <span className="badge-count">{bagItems.length}</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="search-dropdown">
            <div className="search-dropdown-inner">
              <Search size={17} color="#3b2114" />
              <input
                type="text"
                className="search-input"
                placeholder="Search sapphire, huggies, #R2615, bracelet..."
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
            backgroundColor: '#3b2114',
            color: '#f4ede2',
            padding: '0.85rem 1.25rem',
            borderRadius: '6px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.28)',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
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
            JSA JEWELRY • NEW YORK CITY
          </p>
          <h1 className="hero-title">
            Where Diamonds Meet Timeless Designs
          </h1>
          <p className="hero-subtitle">
            Fine Jewelry • Custom Designs • Exceptional Craftsmanship
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn-pill-primary"
              onClick={() => scrollToSection('collection')}
            >
              Explore Collections
            </button>
            <button
              type="button"
              className="btn-pill-outline-light"
              onClick={() => setAppointmentOpen(true)}
            >
              Book Appointment
            </button>
          </div>
        </div>
      </section>

      {/* ==================== BRAND STORY BAND ==================== */}
      <section id="story" className="story-band">
        <div className="story-inner">
          <h2 className="section-serif-heading">
            Your Trusted Fine Jeweler In New York City
          </h2>
          <p className="story-text">
            Based in the heart of New York City, JSA Jewelry curates heirloom-quality
            natural diamonds, vibrant sapphires, rubies, and luxury timepieces. Every
            piece is thoughtfully crafted to celebrate life&apos;s defining milestones
            with enduring brilliance.
          </p>
          <p className="story-text">
            From bespoke engagement rings and custom-fitted diamond bracelets to
            personalized interior engraving, our private atelier brings your exact
            vision to life—available in 14K white, yellow, or rose gold and platinum.
          </p>
        </div>
      </section>

      {/* ==================== FEATURED FINE JEWELRY ==================== */}
      <section id="collection" className="collection-section">
        <div className="collection-container">
          <div className="collection-header">
            <h2 className="section-serif-heading">Signature Fine Jewelry</h2>
            <div className="filter-pills">
              {['All', 'Rings', 'Earrings', 'Bracelets'].map((cat) => (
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
              ))}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#6c5649', padding: '2rem 0' }}>
              No pieces matched &ldquo;{searchQuery}&rdquo;. Try clearing your search.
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
                        <img src={item.image} alt={item.title} loading="lazy" />
                        <span className="style-tag">{item.styleCode}</span>
                        <button
                          type="button"
                          className={`wishlist-float-btn ${isSaved ? 'saved' : ''}`}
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
                        View &amp; Inquire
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
                {showAllPieces ? 'Show Featured 4' : 'View All Pieces'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==================== SHOP BY STYLE BAND ==================== */}
      <section className="style-band">
        <h2 className="section-serif-heading">Shop By Style</h2>
        <div className="style-grid">
          {STYLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="style-card"
              onClick={() => scrollToSection('collection', cat.id)}
            >
              <img src={cat.image} alt={cat.label} loading="lazy" />
              <div className="style-card-overlay">
                <span className="style-card-label">{cat.label}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== 50/50 SPLIT CUSTOM DESIGN ==================== */}
      <section id="custom-design" className="split-section">
        <div className="split-container">
          <div className="split-left">
            <h2 className="section-serif-heading">
              Personalized Custom Jewelry Design In NYC
            </h2>
            <p>
              At JSA Jewelry, we believe your piece should be as individual as your
              story. From selecting natural GIA-certified diamonds and rare sapphires
              to refining every prong and bezel, our bespoke process puts you at the
              center of creation.
            </p>
            <p>
              Whether you are commissioning a custom-fitted emerald-cut tennis
              bracelet, a split-shank engagement ring, or secret interior engraving,
              our craftsmen deliver precision and warmth at every step.
            </p>
            <button
              type="button"
              className="btn-pill-outline-light"
              onClick={() => setAppointmentOpen(true)}
            >
              Explore Custom Design
            </button>
          </div>
          <div className="split-right">
            <img
              src="/media/921016984_17918197911554123_3257240641429621950_n.jpg"
              alt="Multi-angle bespoke sapphire and diamond ring craftsmanship"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ==================== REELS / IN MOTION SHOWCASE ==================== */}
      <section className="reels-section">
        <div className="reels-container">
          <div className="reels-header">
            <h2 className="section-serif-heading">Craftsmanship In Motion</h2>
            <p className="reels-sub">
              Follow {BRAND_INFO.instagramHandle} for Daily Creations
            </p>
          </div>
          <div className="reels-grid">
            {REEL_VIDEOS.map((reel) => (
              <div key={reel.id} className="reel-card">
                <video src={reel.src} autoPlay loop muted playsInline />
                <div className="reel-caption">
                  <span>{reel.subtitle}</span>
                  <h4>{reel.title}</h4>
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
            <h4>Get in touch</h4>
            <ul>
              <li>{BRAND_INFO.location}</li>
              <li>
                <a href={BRAND_INFO.phoneHref}>{BRAND_INFO.phone}</a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram: {BRAND_INFO.instagramHandle}
                </a>
              </li>
              <li>TikTok: {BRAND_INFO.tiktokHandle}</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>About</h4>
            <ul>
              <li>
                <a href="#story">About JSA Jewelry</a>
              </li>
              <li>
                <a href="#custom-design">Custom Design</a>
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
                  Book Private Consultation
                </button>
              </li>
              <li>
                <a href={BRAND_INFO.phoneHref}>Contact Us</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Collections</h4>
            <ul>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Rings')}
                >
                  Engagement &amp; Rings
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Earrings')}
                >
                  Diamond &amp; Gemstone Hoops
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Bracelets')}
                >
                  Tennis Bracelets &amp; Bangles
                </a>
              </li>
              <li>
                <a href="#custom-design">Luxury Watches &amp; Bespoke</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Policies</h4>
            <ul>
              <li>Bespoke Sizing &amp; Engraving</li>
              <li>Insured NYC &amp; Nationwide Delivery</li>
              <li>Lifetime Cleaning &amp; Care</li>
              <li>Privacy &amp; Terms</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Join our VIP List</h4>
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
              <p style={{ color: '#d6bfa9', marginBottom: '1rem' }}>
                Welcome to JSA Jewelry NYC VIP list.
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
              <a
                href={BRAND_INFO.phoneHref}
                className="social-pill"
                aria-label="Call JSA"
              >
                <Phone size={16} />
              </a>
              <button
                type="button"
                className="social-pill"
                style={{ border: 'none', cursor: 'pointer' }}
                aria-label="Custom Inquiry"
                onClick={() => setAppointmentOpen(true)}
              >
                <Sparkles size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 JSA Jewelry | NYC. All rights reserved.</span>
          <span>Fine Jewelry • Custom Designs • Exceptional Craftsmanship</span>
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
                alt="JSA Jewelry"
                style={{ height: '48px', width: 'auto' }}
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
                onClick={() => scrollToSection('collection', 'All')}
              >
                New Arrivals
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Rings')}
              >
                Engagement &amp; Rings
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Earrings')}
              >
                Earrings &amp; Hoops
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Bracelets')}
              >
                Bracelets &amp; Bangles
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('custom-design')}
              >
                Custom Design
              </button>
              <button type="button" onClick={() => scrollToSection('story')}>
                About JSA NYC
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAppointmentOpen(true);
                }}
              >
                Book Appointment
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
                <img
                  src={selectedProduct.gallery[activeGalleryIdx]}
                  alt={selectedProduct.title}
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    borderRadius: '6px',
                  }}
                />
                {selectedProduct.gallery.length > 1 && (
                  <div className="quickview-thumbs">
                    {selectedProduct.gallery.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        className={`quickview-thumb ${
                          activeGalleryIdx === idx ? 'active' : ''
                        }`}
                        onClick={() => setActiveGalleryIdx(idx)}
                      >
                        <img src={imgUrl} alt="" />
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
                    color: '#6c5649',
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
                    color: '#3b2114',
                    lineHeight: 1.15,
                    marginBottom: '0.75rem',
                  }}
                >
                  {selectedProduct.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#2c180e',
                    lineHeight: 1.7,
                    marginBottom: '1rem',
                  }}
                >
                  {selectedProduct.description}
                </p>

                <div
                  style={{
                    borderTop: '1px solid #e5dac9',
                    borderBottom: '1px solid #e5dac9',
                    padding: '0.85rem 0',
                    marginBottom: '1.25rem',
                    fontSize: '0.84rem',
                    display: 'grid',
                    gap: '0.4rem',
                  }}
                >
                  <div>
                    <strong>Metal Options:</strong> {selectedProduct.metal}
                  </div>
                  <div>
                    <strong>Gemstones:</strong> {selectedProduct.gemstone}
                  </div>
                  <div>
                    <strong>Customization:</strong> Bespoke sizing, metal &amp;
                    engraving available
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-pill-primary"
                    onClick={() => addToInquiryBag(selectedProduct)}
                  >
                    Add to Inquiry Tray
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

      {/* ==================== APPOINTMENT / CUSTOM DESIGN MODAL ==================== */}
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
              aria-label="Close appointment form"
            >
              <X size={18} />
            </button>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                color: '#3b2114',
                marginBottom: '0.4rem',
              }}
            >
              Private NYC Consultation
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#6c5649' }}>
              Request a bespoke design, ring sizing, or private viewing with JSA
              Jewelry NYC, or call us directly at {BRAND_INFO.phone}.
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
              <select className="form-field" defaultValue="Custom Design">
                <option value="Custom Design">Custom Jewelry Design</option>
                <option value="Engagement Ring">Engagement / Bridal</option>
                <option value="Earrings / Bracelets">
                  Fine Earrings &amp; Bracelets
                </option>
                <option value="Luxury Watches">Luxury Watches</option>
              </select>
              <textarea
                rows={3}
                className="form-field"
                placeholder="Tell us about your dream piece, preferred metal (14K White/Yellow/Rose or Platinum), or style code..."
              />
              <button type="submit" className="btn-pill-primary">
                Send Inquiry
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
                color: '#3b2114',
                marginBottom: '0.75rem',
              }}
            >
              Your Inquiry Tray ({bagItems.length})
            </h3>
            {bagItems.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: '#6c5649' }}>
                Your inquiry tray is currently empty. Select any piece to request
                pricing, metal customization, or a private NYC viewing.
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
                      borderBottom: '1px solid #e5dac9',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '56px',
                        height: '56px',
                        objectFit: 'cover',
                        borderRadius: '4px',
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#6c5649' }}>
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
