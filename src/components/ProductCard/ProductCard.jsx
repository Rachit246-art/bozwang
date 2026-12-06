import React from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './ProductCard.css';

export default function ProductCard({ product, viewMode = 'grid' }) {
  const { t } = useLanguage();
  return (
    <article className={`bw-product-card ${viewMode === 'list' ? 'is-list' : ''}`}>
      <div className="bw-product-img-wrap">
        <Link to={product.href}>
          <img src={product.image} alt={product.alt || product.title} loading="lazy" />
        </Link>
        {product.isHot && <span className="bw-badge-hot">HOT</span>}
        {product.hasVideo && (
          <Link to={product.href} className="bw-badge-video" aria-label="Watch product video">
            <Play size={14} fill="#fff" color="#fff" />
          </Link>
        )}
      </div>
      <div className="bw-product-info">
        <h2 className="bw-product-title">
          <Link to={product.href} className="ellipsis_two">
            {product.title}
          </Link>
        </h2>
        {product.summary && (
          <p className="bw-product-summary ellipsis_two">{product.summary}</p>
        )}
        <div className="bw-product-actions">
          <Link to="/contactus.html#zixun" className="bw-consult-link">
            {t('Immediately consult')}
          </Link>
        </div>
      </div>
    </article>
  );
}
