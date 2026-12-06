import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, FileText, ArrowRight, MapPin } from 'lucide-react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { NEWS_ARTICLES } from '../../data/newsData';
import { useLanguage } from '../../context/LanguageContext';
import Reveal from '../../components/Reveal/Reveal';
import './News.css';

export default function News() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="bw-news-page">
      <PageBanner title="NEWS CENTER" variant="news" />

      <section className="bw-news-body">
        <div className="bw-container">
          <div className="bw-news-topbar">
            <div className="bw-news-tabs">
              <button
                type="button"
                className={activeTab === 'all' ? 'active' : ''}
                onClick={() => setActiveTab('all')}
              >
                {t('All news')}
              </button>
              <button
                type="button"
                className={activeTab === 'news' ? 'active' : ''}
                onClick={() => setActiveTab('news')}
              >
                {t('News')}
              </button>
              <Link to="/othercate/othername/faq.html" className="bw-news-tab-link">
                {t('FAQ')}
              </Link>
            </div>

            <div className="bw-news-breadcrumb">
              <MapPin size={14} />
              <span>{t('Your location:')}</span>
              <Link to="/">{t('Home')}</Link>
              <span>&gt;</span>
              <span className="current">{t('News')}</span>
            </div>
          </div>

          <div className="bw-news-list">
            {NEWS_ARTICLES.map((article, idx) => (
              <Reveal key={article.slug} delay={(idx % 4) * 0.05}>
                <article className="bw-news-row">
                <div className="bw-news-thumb">
                  <Link to={article.href}>
                    <img src={article.image} alt={article.title} loading="lazy" />
                  </Link>
                </div>

                <div className="bw-news-content">
                  <h5>
                    <Link to={article.href}>{article.title}</Link>
                  </h5>
                  <p className="bw-news-excerpt">{article.excerpt}</p>
                  <div className="bw-news-meta">
                    <span>
                      <Eye size={14} /> {12 + idx * 3}
                    </span>
                    <span>|</span>
                    <Link to={article.href} className="bw-news-read">
                      <FileText size={14} /> {t('Read More')}
                    </Link>
                  </div>
                </div>

                <div className="bw-news-date-col">
                  <p>{article.date}</p>
                  <Link to={article.href} aria-label={`Read ${article.title}`}>
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
