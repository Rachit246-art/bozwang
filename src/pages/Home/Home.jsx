import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  HERO_SLIDES,
  HOME_STATS,
  SIX_MAIN_SERIES,
  HOME_ABOUT,
  TESTIMONIALS,
  PARTNER_LOGOS,
  WHY_CHOOSE_US,
} from '../../data/homeData';
import { NEWS_ARTICLES } from '../../data/newsData';
import { useLanguage } from '../../context/LanguageContext';
import Reveal from '../../components/Reveal/Reveal';
import IndustriesServed from '../../components/IndustriesServed/IndustriesServed';
import './Home.css';

function AnimatedStat({ value, suffix }) {
  const target = parseInt(value, 10);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <span className="bw-stat-num">
      {count}
      {suffix && <em>{suffix}</em>}
    </span>
  );
}

export default function Home() {
  const { t, lang } = useLanguage();
  const [heroIdx, setHeroIdx] = useState(0);
  const heroVideoRef = useRef(null);
  const [seriesPage, setSeriesPage] = useState(0); // 0 = 01-03, 1 = 04-06
  const [testiIdx, setTestiIdx] = useState(0);
  const [partnerIdx, setPartnerIdx] = useState(0);
  const [newsIdx, setNewsIdx] = useState(0);
  const [pauseTesti, setPauseTesti] = useState(false);
  const [pausePartner, setPausePartner] = useState(false);
  const [pauseNews, setPauseNews] = useState(false);

  useEffect(() => {
    if (heroIdx === 0 && heroVideoRef.current) {
      heroVideoRef.current.play().catch(() => {});
    }
  }, [heroIdx]);

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (pauseTesti) return;
    const id = setInterval(() => {
      setTestiIdx((i) => (i + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [pauseTesti]);

  useEffect(() => {
    if (pausePartner) return;
    const id = setInterval(() => {
      setPartnerIdx((i) => (i + 1) % PARTNER_LOGOS.length);
    }, 2800);
    return () => clearInterval(id);
  }, [pausePartner]);

  useEffect(() => {
    if (pauseNews) return;
    const newsCount = Math.min(NEWS_ARTICLES.length, 7);
    const id = setInterval(() => {
      setNewsIdx((i) => (i + 1) % newsCount);
    }, 5000);
    return () => clearInterval(id);
  }, [pauseNews]);

  const prevHero = () => setHeroIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextHero = () => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);

  const visibleSeries = SIX_MAIN_SERIES.slice(seriesPage * 3, seriesPage * 3 + 3);

  const visibleTestimonials = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(testiIdx + offset) % TESTIMONIALS.length]
  );

  const visiblePartners = [0, 1, 2, 3, 4].map(
    (offset) => PARTNER_LOGOS[(partnerIdx + offset) % PARTNER_LOGOS.length]
  );

  const visibleNews = [0, 1, 2].map(
    (offset) => NEWS_ARTICLES[(newsIdx + offset) % NEWS_ARTICLES.length]
  );

  const row1Reasons = WHY_CHOOSE_US.filter((r) => r.row === 1);
  const row2Reasons = WHY_CHOOSE_US.filter((r) => r.row === 2);

  return (
    <div className="bw-home">
      {/* 1. Hero Banner Slider */}
      <section className="bw-hero">
        <div className="bw-hero-slides">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`bw-hero-slide ${idx === heroIdx ? 'active' : ''}`}
            >
              {slide.type === 'video' ? (
                <video
                  ref={heroVideoRef}
                  className="bw-hero-video"
                  src={slide.videoSrc}
                  poster={slide.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                />
              ) : (
                <>
                  <img className="bw-hero-desktop-img" src={slide.image} alt={slide.alt} />
                  <img className="bw-hero-mobile-img" src={slide.mobileImage} alt={slide.alt} />
                </>
              )}
            </div>
          ))}
        </div>

        <div className="bw-hero-controls">
          <div className="bw-container bw-hero-controls-inner">
            <div className="bw-hero-counter">
              <span className="current">{heroIdx + 1}</span>
              <span className="slash">/</span>
              <span className="total">{HERO_SLIDES.length}</span>
            </div>
            <div className="bw-hero-arrows">
              <button
                type="button"
                className="bw-hero-arrow bw-hero-prev"
                onClick={prevHero}
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="bw-hero-arrow bw-hero-next"
                onClick={nextHero}
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats & CTA Bar */}
      <section className="bw-stats-section">
        <div className="bw-container">
          <div className="bw-stats-wrapper">
            <ul className="bw-stats-left">
              {HOME_STATS.map((stat) => (
                <li key={stat.label}>
                  <AnimatedStat value={stat.value} suffix={stat.suffix} />
                  <p>{t(stat.label)}</p>
                </li>
              ))}
            </ul>
            <div className="bw-stats-right">
              <span>{t('Professional Supplier')}</span>
              <Link to="/contactus.html" className="index_btn">
                {t('Consult Now')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Products - Six Main Series */}
      <section className="bw-series-section">
        <div className="bw-container">
          <Reveal>
            <p className="index_sub_title">{t('Our Products')}</p>
            <h2 className="index_title">
              {lang === 'hi' ? (
                t('Six Main Series')
              ) : (
                <>
                  Six <b>Main</b> Series
                </>
              )}
            </h2>
          </Reveal>

          <div className="bw-series-carousel">
            <button
              type="button"
              className={`bw-series-arrow prev ${seriesPage === 0 ? 'is-muted' : ''}`}
              onClick={() => setSeriesPage(0)}
              aria-label="Previous series"
            >
              <ChevronLeft size={20} />
            </button>

            <motion.div
              key={seriesPage}
              initial={{ opacity: 0.4, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="bw-series-checkerboard"
            >
              {visibleSeries.map((item, localIdx) => {
                const textFirst = localIdx % 2 === 0;
                const textCard = (
                  <Link
                    to={item.href}
                    className={`bw-series-text-card ${textFirst ? 'arrow-down' : 'arrow-up'}`}
                  >
                    <div className="bw-series-num">{item.num}</div>
                    <h3 className="bw-series-title">{t(item.title)}</h3>
                    <p className="bw-series-desc">{t(item.desc)}</p>
                  </Link>
                );
                const imgCard = (
                  <Link to={item.href} className="bw-series-img-card">
                    <img src={item.image} alt={item.title} />
                  </Link>
                );
                return (
                  <div key={item.num} className="bw-series-col">
                    {textFirst ? (
                      <>
                        {textCard}
                        {imgCard}
                      </>
                    ) : (
                      <>
                        {imgCard}
                        {textCard}
                      </>
                    )}
                  </div>
                );
              })}
            </motion.div>

            <button
              type="button"
              className={`bw-series-arrow next ${seriesPage === 1 ? 'is-muted' : ''}`}
              onClick={() => setSeriesPage(1)}
              aria-label="Next series"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. About Us Banner Section */}
      <section
        className="bw-home-about"
        style={{ backgroundImage: `url(${HOME_ABOUT.bgImage})` }}
      >
        <div className="bw-container bw-home-about-inner">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="bw-home-about-box"
          >
            <h3>{t(HOME_ABOUT.title)}</h3>
            <p>
              {lang === 'hi' ? (
                t('home_about_text')
              ) : (
                <>
                  Competent Crimping Machinery Pvt. Ltd., founded in 2001, is a
                  large-scale wire harness automatic intelligent equipment manufacturer in China.
                  <br />
                  The company covers an area of 50 mu, with a plant area of 45000 square meters.
                  It has 500+ employees, has a mature design and management team, and has
                  accumulated rich industry experience.
                  <br />
                  It has successively passed ISO9001, iso45001,...
                </>
              )}
            </p>
            <Link to={HOME_ABOUT.link} className="bw-home-about-btn">
              {t('Read More')}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. Customer Testimonials - Happy Customer Says */}
      <section
        className="bw-testimonials-section"
        onMouseEnter={() => setPauseTesti(true)}
        onMouseLeave={() => setPauseTesti(false)}
      >
        <div className="bw-container">
          <Reveal>
            <p className="index_sub_title">{t('Our Aim Is To Satisfy Our Customers')}</p>
            <h2 className="index_title">
              {lang === 'hi' ? (
                t('Happy Customer Says')
              ) : (
                <>
                  Happy <b>Customer</b> Says
                </>
              )}
            </h2>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={testiIdx}
              initial={{ opacity: 0.5, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.5, x: -24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="bw-testimonials-grid"
            >
              {visibleTestimonials.map((item) => (
                <div key={item.id} className="bw-testimonial-card">
                  <img src={item.quoteIcon} alt="quote" className="bw-quote-ico" />
                  <div className="bw-testimonial-info">
                    <strong>{t(item.text)}</strong>
                    <div className="bw-testimonial-meta">
                      <span>{t(item.country)}</span>
                      <i>{item.date}</i>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="bw-dots">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                className={`bw-dot ${idx === testiIdx ? 'active' : ''}`}
                onClick={() => setTestiIdx(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Partner / Client Logos Strip */}
      <section
        className="bw-partners-section"
        onMouseEnter={() => setPausePartner(true)}
        onMouseLeave={() => setPausePartner(false)}
      >
        <div className="bw-partners-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={partnerIdx}
              initial={{ opacity: 0.65, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.65, x: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="bw-partners-row"
            >
              {visiblePartners.map((p) => (
                <div key={p.id} className="bw-partner-card">
                  <img src={p.image} alt={p.alt} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
          <div className="bw-dots">
            {PARTNER_LOGOS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`bw-dot ${idx === partnerIdx ? 'active' : ''}`}
                onClick={() => setPartnerIdx(idx)}
                aria-label={`Go to partner slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us */}
      <section className="bw-why-section">
        <div className="bw-container">
          <Reveal>
            <p className="index_sub_title">{t('Reasons To Choose Regenato')}</p>
            <h2 className="index_title">
              {lang === 'hi' ? (
                t('Why Choose Us')
              ) : (
                <>
                  Why <b>Choose</b> Us
                </>
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bw-why-grid-row1">
            {row1Reasons.map((item) => (
              <div key={item.id} className="bw-why-card">
                <img src={item.image} alt={t(item.title)} />
                <div className="bw-why-overlay">
                  <h3 className="bw-why-card-title">{t(item.title)}</h3>
                  {item.desc && <p className="bw-why-card-desc">{t(item.desc)}</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="bw-why-grid-row2">
            {row2Reasons.map((item) => (
              <div key={item.id} className="bw-why-card bw-why-card--wide">
                <img src={item.image} alt={t(item.title)} />
                <div className="bw-why-overlay">
                  <h3 className="bw-why-card-title">{t(item.title)}</h3>
                </div>
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Industries Served */}
      <IndustriesServed />

      {/* 9. News Center */}
      <section
        className="bw-news-section"
        onMouseEnter={() => setPauseNews(true)}
        onMouseLeave={() => setPauseNews(false)}
      >
        <div className="bw-container">
          <Reveal>
            <p className="index_sub_title">{t('Learn About Our Latest News')}</p>
            <h2 className="index_title">{t('News Center')}</h2>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={newsIdx}
              initial={{ opacity: 0.5, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.5, x: -24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="bw-home-news-grid"
            >
              {visibleNews.map((article) => {
                const parts = article.date.split(' ');
                const dayMonth = parts[0] ? `${parts[0]} ${parts[1] || ''}` : '2026';
                return (
                  <article key={article.slug} className="bw-home-news-card">
                    <div className="bw-home-news-date">
                      <span className="ym">{dayMonth}</span>
                      <span className="yr">2026</span>
                    </div>
                    <div className="bw-home-news-body">
                      <h3>
                        <Link to={article.href} className="ellipsis_two">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="ellipsis_three">{article.excerpt}</p>
                      <Link to={article.href} className="bw-news-readmore">
                        {t('Read More >')}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="bw-dots">
            {NEWS_ARTICLES.slice(0, 7).map((a, idx) => (
              <button
                key={a.slug}
                type="button"
                className={`bw-dot ${idx === newsIdx ? 'active' : ''}`}
                onClick={() => setNewsIdx(idx)}
                aria-label={`Go to news slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
