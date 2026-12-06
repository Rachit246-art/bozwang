import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import './PageBanner.css';

export default function PageBanner({
  title,
  breadcrumbs = [],
  variant = 'worldmap',
  bgImage,
}) {
  const { t } = useLanguage();
  if (variant === 'dark') {
    return (
      <section
        className="bw-page-banner bw-page-banner--dark"
        style={bgImage ? { backgroundImage: `url(${bgImage})` } : undefined}
      >
        <div className="bw-page-banner-dark-overlay">
          <div className="bw-container">
            {breadcrumbs.length > 0 && (
              <div className="bw-banner-breadcrumb-light">
                {breadcrumbs.map((b, i) => (
                  <React.Fragment key={b.label}>
                    {i > 0 && <span className="sep">/</span>}
                    {b.path ? <Link to={b.path}>{t(b.label)}</Link> : <span>{t(b.label)}</span>}
                  </React.Fragment>
                ))}
              </div>
            )}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bw-banner-title-white"
            >
              {t(title)}
            </motion.h1>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'news') {
    return (
      <section className="bw-page-banner bw-page-banner--news">
        <div className="bw-page-banner-news-overlay">
          <div className="bw-container bw-banner-news-inner">
            <div className="bw-quote-mark-bg">“</div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bw-banner-title-news"
            >
              {t(title)}
            </motion.h1>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bw-page-banner bw-page-banner--worldmap">
      <div className="bw-container bw-worldmap-inner">
        <div className="bw-quote-mark-worldmap">“</div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bw-banner-title-blue"
        >
          {t(title)}
        </motion.h1>
      </div>
    </section>
  );
}
