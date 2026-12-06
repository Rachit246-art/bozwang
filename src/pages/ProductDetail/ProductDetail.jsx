import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import PageBanner from '../../components/PageBanner/PageBanner';
import ProductSidebar from '../../components/ProductSidebar/ProductSidebar';
import ProductCard from '../../components/ProductCard/ProductCard';
import { PRODUCTS, DEFAULT_TECHNICAL_SPECS } from '../../data/productsData';
import { FAQ_ITEMS } from '../../data/faqData';
import { NEWS_ARTICLES } from '../../data/newsData';
import { useLanguage } from '../../context/LanguageContext';
import Reveal from '../../components/Reveal/Reveal';
import './ProductDetail.css';

export default function ProductDetail() {
  const { t } = useLanguage();
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bw-product-detail-page">
      <PageBanner
        title={product.title}
        variant="worldmap"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Products', path: '/product.html' },
          { label: product.title },
        ]}
      />

      <section className="bw-pd-body">
        <div className="bw-container bw-products-layout">
          <ProductSidebar activeSlug={product.subcategory} />

          <div className="bw-pd-main">
            {/* Top Overview */}
            <Reveal>
              <div className="bw-pd-overview">
                <div className="bw-pd-gallery">
                  <div className="bw-pd-main-img">
                    <img src={product.image} alt={product.title} />
                  </div>
                </div>

                <div className="bw-pd-summary-card">
                  <h1>{product.title}</h1>
                  <ul className="bw-pd-attrs">
                    {(product.attributes || []).map((attr) => (
                      <li key={attr.label}>
                        <span>{attr.label}:</span> <strong>{attr.value}</strong>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contactus.html#zixun" className="index_btn bw-pd-inquire-btn">
                    {t('Inquire Now')}
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Product Detail Tabs */}
            <Reveal delay={0.08}>
              <div className="bw-pd-detail-box">
              <div className="bw-pd-tab-header">
                <span className="active">{t('Product Detail')}</span>
              </div>

              <div className="bw-pd-section">
                <h3>{t('Introduction')}</h3>
                <p>
                  {product.title} is engineered by Competent Crimping Machinery Pvt. Ltd.
                  for high-precision wire harness processing. Equipped with servo drive control,
                  digital crimp-height adjustment, and optional crimp force monitoring (CFM) and CCD
                  vision inspection, it delivers stable performance and high qualified rates for
                  automotive, new energy, and communication wire harnesses.
                </p>
              </div>

              <div className="bw-pd-section">
                <h3>{t('Features')}</h3>
                <ol className="bw-pd-features-list">
                  <li>PLC + touch screen human-machine interface with parameter memory and recipe storage.</li>
                  <li>High-precision servo feeding, cutting, stripping, and terminal crimping.</li>
                  <li>Modular station design supporting waterproof seal insertion and twisting/tinning.</li>
                  <li>Optional crimp force analyzer (OES) and MES production traceability.</li>
                </ol>
              </div>

              <div className="bw-pd-section">
                <h3>{t('Technical Parameters')}</h3>
                <div className="bw-pd-table-wrap">
                  <table className="bw-pd-table">
                    <tbody>
                      {DEFAULT_TECHNICAL_SPECS.filter(
                        (row) => !row.label.toLowerCase().includes('bzw-1.0')
                      ).map((row) => (
                        <tr key={row.label}>
                          <th>{row.label}</th>
                          <td>{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bw-pd-section">
                <h3>{t('Related Products')}</h3>
                <div className="bw-pd-related-grid">
                  {related.map((rp) => (
                    <ProductCard key={rp.slug} product={rp} />
                  ))}
                </div>
              </div>

              <div className="bw-pd-section">
                <h3>{t('FAQs')}</h3>
                <div className="bw-pd-faq-list">
                  {FAQ_ITEMS.map((item, idx) => (
                    <div key={item.q} className="bw-pd-faq-item">
                      <button
                        type="button"
                        className="bw-pd-faq-q"
                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={16}
                          style={{
                            transform: openFaq === idx ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.25s',
                          }}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {openFaq === idx && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="bw-pd-faq-a"
                            style={{ overflow: 'hidden' }}
                          >
                            {item.a}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bw-pd-section">
                <h3>{t('Recent News')}</h3>
                <ul className="bw-pd-recent-news">
                  {NEWS_ARTICLES.slice(0, 3).map((n) => (
                    <li key={n.slug}>
                      <Link to={n.href}>{n.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
