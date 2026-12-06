import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ChevronDown, X, Menu, Plus, Minus } from 'lucide-react';
import { NAV_ITEMS, LANGUAGES, SITE_INFO } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const { lang: currentLang, setLang: setCurrentLang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/product.html?q=${encodeURIComponent(q)}` : '/product.html');
    setSearchOpen(false);
    setMobileSearchOpen(false);
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path.replace('.html', ''));
  };

  const activeLangObj = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[11];

  return (
    <>
      <header className={`bw-header ${scrolled ? 'is-scrolled' : ''} ${searchOpen ? 'search-pushed' : ''}`}>
        {/* Top slide-down desktop search bar */}
        <div className={`bw-top-search ${searchOpen ? 'active' : ''}`}>
          <div className="bw-container bw-top-search-inner">
            <form onSubmit={handleSearchSubmit} className="bw-top-search-form">
              <input
                type="text"
                placeholder={t('Product Search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Product Search"
              />
              <button type="submit" aria-label="Submit search">
                <Search size={18} color="#fff" />
              </button>
            </form>
            <button
              type="button"
              className="bw-top-search-close"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="bw-container bw-header-desktop">
          <div className="bw-logo">
            <Link to="/" aria-label={SITE_INFO.companyName}>
              <img src={SITE_INFO.logo} alt="REGENATO logo" />
            </Link>
            <h1 className="sr-only">{SITE_INFO.companyName}</h1>
          </div>

          <nav className="bw-nav" aria-label="Main navigation">
            <ul className="bw-main-nav">
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.path}
                  className={`bw-nav-item ${isActive(item.path) ? 'menu_on' : ''} ${
                    item.children ? 'has-dropdown' : ''
                  }`}
                >
                  <Link to={item.path}>
                    <h2>{t(item.label)}</h2>
                  </Link>
                  {item.children && (
                    <ul className="bw-dropdown">
                      {item.children.map((sub) => (
                        <li key={sub.path}>
                          <Link to={sub.path}>
                            <h3>{t(sub.label)}</h3>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="bw-header-actions">
            <button
              type="button"
              className="bw-search-trigger"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Open product search"
            >
              <Search size={20} />
            </button>

            <div className="bw-lang-selector">
              <div className="bw-lang-current">
                <img src={activeLangObj.flag} alt={activeLangObj.label} width="22" height="16" />
                <span>{currentLang.toUpperCase()}</span>
                <ChevronDown size={14} />
              </div>
              <div className="bw-lang-dropdown">
                <ul>
                  {LANGUAGES.map((lang) => (
                    <li key={lang.code}>
                      {lang.external ? (
                        <a href={lang.href} target="_blank" rel="noopener noreferrer">
                          <img src={lang.flag} alt={lang.label} width="18" height="13" />
                          <span>{lang.label}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          className={lang.code === currentLang ? 'on' : ''}
                          onClick={() => setCurrentLang(lang.code)}
                        >
                          <img src={lang.flag} alt={lang.label} width="18" height="13" />
                          <span>{lang.label}</span>
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Header Bar */}
        <div className="bw-header-mobile">
          <div className="bw-mobile-bar">
            <Link to="/" className="bw-mobile-logo">
              <img src={SITE_INFO.logo} alt="REGENATO logo" />
            </Link>
            <div className="bw-mobile-icons">
              <button
                type="button"
                className="bw-mobile-icon-btn"
                onClick={() => setMobileSearchOpen((v) => !v)}
                aria-label="Toggle search"
              >
                <Search size={22} />
              </button>
              <button
                type="button"
                className="bw-mobile-icon-btn"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={26} />
              </button>
            </div>
          </div>
          {mobileSearchOpen && (
            <div className="bw-mobile-search-bar">
              <form onSubmit={handleSearchSubmit}>
                <input
                  type="text"
                  placeholder="Product Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">
                  <Search size={18} />
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Slide-in Drawer */}
      {mobileMenuOpen && (
        <div
          className="bw-mobile-overlay active"
          onClick={() => setMobileMenuOpen(false)}
        >
        <aside className="bw-mobile-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="bw-mobile-drawer-top">
            <button
              type="button"
              className="bw-mobile-lang-btn"
              onClick={() => setMobileLangOpen((v) => !v)}
            >
              <img src={activeLangObj.flag} alt={activeLangObj.label} width="22" height="16" />
              <span>{activeLangObj.label}</span>
              <ChevronDown size={14} />
            </button>
            <button
              type="button"
              className="bw-mobile-close-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          {mobileLangOpen && (
            <ul className="bw-mobile-lang-list">
              {LANGUAGES.map((lang) => (
                <li key={lang.code}>
                  {lang.external ? (
                    <a href={lang.href} target="_blank" rel="noopener noreferrer">
                      <img src={lang.flag} alt={lang.label} width="18" height="13" />
                      <span>{lang.label}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentLang(lang.code);
                        setMobileLangOpen(false);
                      }}
                    >
                      <img src={lang.flag} alt={lang.label} width="18" height="13" />
                      <span>{lang.label}</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}

          <ul className="bw-mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <div className="bw-mobile-nav-row">
                  <Link to={item.path} onClick={() => setMobileMenuOpen(false)}>
                    {t(item.label)}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className="bw-mobile-expand"
                      onClick={() => setMobileProductsOpen((v) => !v)}
                      aria-label="Toggle Products submenu"
                    >
                      {mobileProductsOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </button>
                  )}
                </div>
                {item.children && mobileProductsOpen && (
                  <ul className="bw-mobile-subnav">
                    {item.children.map((sub) => (
                      <li key={sub.path}>
                        <Link to={sub.path} onClick={() => setMobileMenuOpen(false)}>
                          {t(sub.label)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </aside>
      </div>
      )}
    </>
  );
}
