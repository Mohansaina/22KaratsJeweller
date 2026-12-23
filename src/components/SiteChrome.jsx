'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  MapPin,
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Mail,
  Check,
} from 'lucide-react';
import { BRAND_INFO, LOGO_IMAGE } from '../data/inventory';
import { useStore } from '../context/StoreContext';
import MediaRenderer from './MediaRenderer';

export function SiteHeader({
  searchQuery = '',
  onSearchChange = null,
  onSelectCollection = null,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlist, bagItems, setBagOpen, setAppointmentOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoSpinning, setLogoSpinning] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogoClick = (e) => {
    e.preventDefault();
    setLogoSpinning(true);
    setMobileMenuOpen(false);
    setTimeout(() => setLogoSpinning(false), 680);

    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  const navigateToSection = (sectionId, filterGroup = null) => {
    setMobileMenuOpen(false);
    if (pathname === '/') {
      if (filterGroup && onSelectCollection) {
        onSelectCollection(filterGroup);
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <>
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
            <Link
              href="/"
              className="header-action-pill"
              aria-label="Home"
            >
              <Home size={17} />
              <span className="header-btn-label">Home</span>
            </Link>
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-btn mobile-hide-icon"
              aria-label="22 KARATS Location & Instagram"
              title="1 Warstone Lane, Jewellery Quarter, Birmingham • @22.karats"
            >
              <MapPin size={19} />
            </a>
            {onSearchChange && (
              <button
                type="button"
                className="icon-btn"
                aria-label="Search jewellery & grillz"
                onClick={() => setSearchOpen((prev) => !prev)}
              >
                <Search size={19} />
              </button>
            )}
          </div>

          {/* Center Navigation + Centered Logo */}
          <nav className="desktop-nav-center" aria-label="Primary navigation">
            <div className="nav-group">
              <Link
                href="/grillz-builder"
                className={`nav-link ${
                  pathname === '/grillz-builder' ? 'nav-link-active' : ''
                }`}
              >
                GRILLZ BUILDER
              </Link>
              <Link
                href="/bespoke-builder"
                className={`nav-link ${
                  pathname === '/bespoke-builder' ? 'nav-link-active' : ''
                }`}
              >
                BESPOKE FINE
              </Link>
            </div>

            <a
              href="/"
              className="logo-link"
              aria-label="22 KARATS Home"
              onClick={handleLogoClick}
            >
              <img
                src={LOGO_IMAGE}
                alt="22 KARATS Jewellery & Grillz"
                className={`logo-img ${logoSpinning ? 'spinning' : ''}`}
              />
            </a>

            <div className="nav-group">
              <button
                type="button"
                className="nav-link"
                onClick={() => navigateToSection('how-it-works')}
              >
                HOW IT WORKS
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => navigateToSection('buy-sell-trade')}
              >
                SHOWROOM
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
              onClick={() => navigateToSection('grillz-collection')}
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
        {searchOpen && onSearchChange && (
          <div className="search-dropdown">
            <div className="search-dropdown-inner">
              <Search size={17} color="#1e1e1e" />
              <input
                type="text"
                className="search-input"
                placeholder="Search grillz, engagement rings, bracelets, chains, watches..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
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
              <a href="/" onClick={handleLogoClick} aria-label="22 KARATS Home">
                <img
                  src={LOGO_IMAGE}
                  alt="22 KARATS"
                  className={`logo-img ${logoSpinning ? 'spinning' : ''}`}
                  style={{
                    height: '54px',
                    width: '54px',
                  }}
                />
              </a>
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
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link
                href="/grillz-builder"
                onClick={() => setMobileMenuOpen(false)}
              >
                Custom Grillz Builder
              </Link>
              <Link
                href="/bespoke-builder"
                onClick={() => setMobileMenuOpen(false)}
              >
                Custom Rings &amp; Earrings
              </Link>
              <button
                type="button"
                onClick={() => navigateToSection('grillz-collection')}
              >
                Grillz Gallery
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('how-it-works')}
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('buy-sell-trade')}
              >
                Showroom &amp; Bespoke
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAppointmentOpen(true);
                }}
              >
                Book Fitting / Custom Quote
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  const { setAppointmentOpen } = useStore();
  const [vipEmail, setVipEmail] = useState('');
  const [vipSubmitted, setVipSubmitted] = useState(false);

  const handleVipSubmit = (e) => {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    setVipSubmitted(true);
    setVipEmail('');
  };

  return (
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
          <h4>Custom Builders</h4>
          <ul>
            <li>
              <Link href="/grillz-builder">Custom Grillz Builder</Link>
            </li>
            <li>
              <Link href="/bespoke-builder">
                Custom Engagement, Wedding &amp; Earrings
              </Link>
            </li>
            <li>
              <Link href="/#grillz-collection">Grillz Gallery</Link>
            </li>
            <li>
              <Link href="/#how-it-works">How It Works</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>
              <Link href="/#buy-sell-trade">Buy Gold &amp; Watches</Link>
            </li>
            <li>
              <Link href="/#buy-sell-trade">Sell &amp; Part-Exchange</Link>
            </li>
            <li>
              <Link href="/grillz-builder">Dental Mould Kits</Link>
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
              You’re on the 22 KARATS VIP list for new drops &amp; bespoke slots.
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
  );
}

export function GlobalModals() {
  const {
    bagItems,
    removeFromCart,
    bagOpen,
    setBagOpen,
    appointmentOpen,
    setAppointmentOpen,
    formNotice,
    showNotice,
  } = useStore();

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    showNotice(
      'Thank you! 22 KARATS Birmingham will reply shortly via Instagram DM or your contact details.',
      4200
    );
    setAppointmentOpen(false);
  };

  const cartTotal = bagItems.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <>
      {formNotice && (
        <div
          role="status"
          aria-live="polite"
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

      {/* Enquiry / Consultation Modal */}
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
              Book a dental mould fitting at 1 Warstone Lane, Jewellery Quarter,
              Birmingham, or submit your cart for bespoke order confirmation.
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
                <option value="Bridal & Fine">
                  Bridal &amp; Fine Consultation
                </option>
                <option value="Everyday & Watches">
                  Everyday Jewellery &amp; Watches
                </option>
                <option value="Buy / Sell / Trade">
                  Buy • Sell • Trade Valuation
                </option>
              </select>
              <textarea
                rows={3}
                className="form-field"
                placeholder="Tell us the style code, tooth count, ring size, or bespoke idea..."
              />
              <button type="submit" className="btn-pill-primary">
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Unified Cart Modal */}
      {bagOpen && (
        <div className="modal-backdrop" onClick={() => setBagOpen(false)}>
          <div
            className="modal-card"
            style={{ maxWidth: '580px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setBagOpen(false)}
              aria-label="Close cart"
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
              <div style={{ display: 'grid', gap: '1rem' }}>
                <p style={{ fontSize: '0.88rem', color: '#5a544a' }}>
                  Your cart is currently empty. Design custom grillz or select
                  any Bridal &amp; Fine or Everyday &amp; Watches piece.
                </p>
                <Link
                  href="/grillz-builder"
                  className="btn-pill-primary"
                  style={{ textAlign: 'center' }}
                  onClick={() => setBagOpen(false)}
                >
                  Design Custom Grillz
                </Link>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '0.9rem' }}>
                {bagItems.map((item) => {
                  const key = item.cartKey || item.id;
                  return (
                    <div
                      key={key}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.85rem',
                        paddingBottom: '0.85rem',
                        borderBottom: '1px solid #e2d8c7',
                      }}
                    >
                      {item.isCustomGrillz ? (
                        <div
                          style={{
                            width: '58px',
                            height: '58px',
                            borderRadius: '4px',
                            backgroundColor: '#1e1e1e',
                            color: '#cfa75e',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.62rem',
                            fontWeight: 600,
                            flexShrink: 0,
                            border: '1px solid #cfa75e',
                          }}
                        >
                          <span>22K</span>
                          <span>
                            {item.id.startsWith('custom-bespoke-')
                              ? 'BESPOKE'
                              : 'GRILLZ'}
                          </span>
                        </div>
                      ) : (
                        <MediaRenderer
                          mediaType={item.mediaType}
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: '58px',
                            height: '58px',
                            objectFit: 'cover',
                            borderRadius: '4px',
                            backgroundColor: '#111111',
                            flexShrink: 0,
                          }}
                        />
                      )}

                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                          {item.title}
                        </div>
                        {item.isCustomGrillz && item.customSpecs ? (
                          <div
                            style={{
                              fontSize: '0.75rem',
                              color: '#5a544a',
                              marginTop: '0.25rem',
                              lineHeight: 1.5,
                            }}
                          >
                            <div>
                              <strong>
                                {item.id.startsWith('custom-bespoke-')
                                  ? 'Spec:'
                                  : 'Teeth:'}
                              </strong>{' '}
                              {item.customSpecs.teethSummary} (
                              {item.customSpecs.toothIds.join(', ')})
                            </div>
                            <div>
                              <strong>Specs:</strong> {item.customSpecs.metal} •{' '}
                              {item.customSpecs.style} •{' '}
                              {item.customSpecs.finish}
                            </div>
                            <div>
                              <strong>Stones &amp; Add-ons:</strong>{' '}
                              {item.customSpecs.stones}
                              {item.customSpecs.moldKit ? ' • Mold Kit' : ''}
                              {item.customSpecs.rushProduction
                                ? ' • Rush Production'
                                : ''}
                            </div>
                            {item.customSpecs.engraving && (
                              <div>
                                <strong>Notes/Engraving:</strong>{' '}
                                {item.customSpecs.engraving}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div style={{ fontSize: '0.75rem', color: '#5a544a' }}>
                            {item.styleCode} • {item.metal} •{' '}
                            {item.availability}
                          </div>
                        )}
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div
                          style={{
                            fontSize: '0.88rem',
                            fontWeight: 600,
                            color: '#1e1e1e',
                          }}
                        >
                          £{(item.price || 0).toLocaleString()}
                        </div>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => removeFromCart(key)}
                          aria-label="Remove item"
                          style={{ marginTop: '0.25rem' }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '0.25rem',
                    fontSize: '0.98rem',
                    fontWeight: 600,
                  }}
                >
                  <span>Estimated Subtotal</span>
                  <span>£{cartTotal.toLocaleString()}</span>
                </div>

                <button
                  type="button"
                  className="btn-pill-primary"
                  onClick={() => {
                    setBagOpen(false);
                    setAppointmentOpen(true);
                  }}
                >
                  Proceed to Order &amp; Fitting Enquiry
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
