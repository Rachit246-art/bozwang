import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import ProductCard from '../../components/ProductCard/ProductCard';
import { NEWS_ARTICLES } from '../../data/newsData';
import { PRODUCTS } from '../../data/productsData';
import { useLanguage } from '../../context/LanguageContext';
import Reveal from '../../components/Reveal/Reveal';
import './NewsDetail.css';

export default function NewsDetail() {
  const { t } = useLanguage();
  const { slug } = useParams();
  const article = NEWS_ARTICLES.find((a) => a.slug === slug) || NEWS_ARTICLES[0];
  const relatedNews = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 4);
  const relatedProducts = PRODUCTS.slice(0, 3);
  const [comments, setComments] = useState([]);
  const [commentForm, setCommentForm] = useState({ name: '', email: '', text: '' });
  const [commentMsg, setCommentMsg] = useState('');

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentForm.name.trim() || !commentForm.text.trim()) {
      setCommentMsg('Please enter your name and comment.');
      return;
    }
    setComments((prev) => [
      { ...commentForm, date: new Date().toLocaleDateString() },
      ...prev,
    ]);
    setCommentForm({ name: '', email: '', text: '' });
    setCommentMsg('Comment submitted.');
  };

  return (
    <div className="bw-news-detail-page">
      <PageBanner title="NEWS CENTER" variant="news" />

      <section className="bw-nd-body">
        <div className="bw-container bw-nd-container">
          <Reveal>
            <div className="bw-nd-breadcrumb">
              <Link to="/">Home</Link> &gt; <Link to="/news.html">News</Link> &gt;{' '}
              <span>{article.title}</span>
            </div>

            <h1 className="bw-nd-title">{article.title}</h1>
            <div className="bw-nd-meta">
              <span>{article.date}, 2026</span>
              <span>|</span>
              <span>View: 13</span>
            </div>

            <div className="bw-nd-callout">{article.excerpt}</div>
          </Reveal>

          {article.image && (
            <Reveal delay={0.08}>
              <div className="bw-nd-hero-img">
                <img src={article.image} alt={article.title} />
              </div>
            </Reveal>
          )}

          <Reveal delay={0.1}>
            <div className="bw-nd-content">
            <h2>{t('Key Takeaways')}</h2>
            <ul>
              <li>Engineered by Competent Crimping Machinery Pvt. Ltd. for high-precision automotive, new energy, and communication wire harness lines.</li>
              <li>Supports full-servo closed-loop control, recipe storage, and optional MES production traceability.</li>
              <li>Backed by ISO9001, ISO45001, CE, and TUV certifications with global technical support.</li>
            </ul>

            <h2>Industry Overview &amp; Technical Advantages</h2>
            <p>
              Modern wire harness manufacturers face increasing demands for consistent crimp quality,
              ultrasonic welding strength, and rapid changeover across high-mix production runs.
              REGENATO integrates precision mechanical design with Mitsubishi/Panasonic servo systems,
              digital height/pressure monitoring, and intuitive HMI controls to maximize uptime and
              reduce scrap.
            </p>
            <p>
              For distributors, OEMs, and Tier-1 harness suppliers, REGENATO provides factory-direct
              pricing, spare parts availability, and localized after-sales service across North
              America, Europe, North Africa, and Asia.
            </p>
            </div>
          </Reveal>

          <div className="bw-nd-section">
            <h3>{t('Related products')}</h3>
            <div className="bw-nd-related-products">
              {relatedProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>

          <div className="bw-nd-section">
            <h3>{t('Related news')}</h3>
            <ul className="bw-nd-related-news">
              {relatedNews.map((n) => (
                <li key={n.slug}>
                  <Link to={n.href}>{n.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bw-nd-section">
            <h3>{t('I want to comment')}</h3>
            <form onSubmit={handleComment} className="bw-nd-comment-form">
              <div className="bw-nd-comment-row">
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={commentForm.name}
                  onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={commentForm.email}
                  onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
                />
              </div>
              <textarea
                rows={4}
                placeholder="Write your comment..."
                value={commentForm.text}
                onChange={(e) => setCommentForm({ ...commentForm, text: e.target.value })}
              />
              <button type="submit" className="index_btn">
                Submit Comment
              </button>
              {commentMsg && <p className="bw-nd-comment-msg">{commentMsg}</p>}
            </form>

            {comments.length > 0 && (
              <div className="bw-nd-comments-list">
                {comments.map((c, i) => (
                  <div key={i} className="bw-nd-comment-item">
                    <strong>{c.name}</strong> <span>({c.date})</span>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
