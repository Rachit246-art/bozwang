import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../data/productsData';
import { SITE_INFO } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';
import './ProductSidebar.css';

export default function ProductSidebar({ activeSlug }) {
  const { t } = useLanguage();
  const [openCats, setOpenCats] = useState(() =>
    PRODUCT_CATEGORIES.reduce((acc, cat) => {
      acc[cat.slug] = true;
      return acc;
    }, {})
  );

  const toggleCat = (slug) => {
    setOpenCats((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <aside className="bw-product-sidebar">
      <div className="bw-sidebar-box">
        <div className="bw-sidebar-header">{t('Product category')}</div>
        <ul className="bw-cat-tree">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isOpen = openCats[cat.slug];
            const isCatActive = activeSlug === cat.slug;
            return (
              <li key={cat.slug} className="bw-cat-item">
                <div className={`bw-cat-row ${isCatActive ? 'active' : ''}`}>
                  <button
                    type="button"
                    className="bw-cat-toggle"
                    onClick={() => toggleCat(cat.slug)}
                    aria-label={`Toggle ${cat.name}`}
                  >
                    {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </button>
                  <Link to={`/product_category/${cat.slug}.html`}>{t(cat.name)}</Link>
                </div>
                {isOpen && cat.children && (
                  <ul className="bw-subcat-list">
                    {cat.children.map((sub) => (
                      <li
                        key={sub.slug}
                        className={activeSlug === sub.slug ? 'active' : ''}
                      >
                        <Link to={`/product_category/${sub.slug}.html`}>
                          • {t(sub.name)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="bw-sidebar-box bw-sidebar-contact">
        <div className="bw-sidebar-header">{t('Contact Us')}</div>
        <div className="bw-sidebar-contact-body">
          <div className="bw-sc-row">
            <Phone size={15} />
            <div>
              <strong>Tel:</strong> {SITE_INFO.telSidebar}
            </div>
          </div>
          <div className="bw-sc-row">
            <MessageCircle size={15} />
            <div>
              <strong>WhatsApp:</strong>{' '}
              <a href={SITE_INFO.whatsappLink} target="_blank" rel="noopener noreferrer">
                {SITE_INFO.mobile}
              </a>
            </div>
          </div>
          <div className="bw-sc-row">
            <Mail size={15} />
            <div>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
            </div>
          </div>
          <div className="bw-sc-row">
            <MapPin size={15} />
            <div>
              <strong>Add:</strong> {SITE_INFO.address}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
