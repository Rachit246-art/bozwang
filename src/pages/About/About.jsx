import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, X, ArrowLeft, ArrowRight } from 'lucide-react';
import PageBanner from '../../components/PageBanner/PageBanner';
import {
  ABOUT_CONTENT,
  ABOUT_STATS,
  ABOUT_WORKSHOPS,
  DEVELOPMENT_MILESTONES,
  HONOR_CERTIFICATES,
} from '../../data/aboutData';
import { useLanguage } from '../../context/LanguageContext';
import Reveal from '../../components/Reveal/Reveal';
import './About.css';

export default function About() {
  const { t } = useLanguage();
  const [workshopIdx, setWorkshopIdx] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [honorOffset, setHonorOffset] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  const visibleWorkshops = [0, 1, 2].map(
    (offset) => ABOUT_WORKSHOPS[(workshopIdx + offset) % ABOUT_WORKSHOPS.length]
  );

  // Show 4 milestones in the horizontal timeline window starting at windowStart
  const windowStart = Math.min(activeIdx, DEVELOPMENT_MILESTONES.length - 4);
  const visibleMilestones = DEVELOPMENT_MILESTONES.slice(windowStart, windowStart + 4);
  const activeMilestone = DEVELOPMENT_MILESTONES[activeIdx];

  const prevMilestone = () =>
    setActiveIdx((i) => (i - 1 + DEVELOPMENT_MILESTONES.length) % DEVELOPMENT_MILESTONES.length);
  const nextMilestone = () =>
    setActiveIdx((i) => (i + 1) % DEVELOPMENT_MILESTONES.length);

  const visibleHonors = [0, 1, 2, 3, 4].map(
    (offset) => HONOR_CERTIFICATES[(honorOffset + offset) % HONOR_CERTIFICATES.length]
  );

  return (
    <div className="bw-about-page">
      <PageBanner
        title="About Us"
        variant="dark"
        bgImage={ABOUT_CONTENT.bannerBg}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'About' }]}
      />

      {/* 1. Main Intro + 3 Stats + 3-Photo Workshop Carousel */}
      <section className="bw-about-intro">
        <div className="bw-container bw-about-intro-inner">
          <Reveal>
            <h2 className="index_title">
              {t(ABOUT_CONTENT.headlinePrefix)}
              <b>{t(ABOUT_CONTENT.headlineHighlight)}</b>
              {t(ABOUT_CONTENT.headlineSuffix)}
            </h2>

            <div className="bw-about-paragraphs">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{t(p)}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="bw-about-stats">
              {ABOUT_STATS.map((s) => (
                <li key={s.value}>
                  <div className="bw-about-stat-val">{s.value}</div>
                  <p className="bw-about-stat-desc">{t(s.desc)}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="bw-about-workshops">
            <div className="bw-workshop-grid">
              {visibleWorkshops.map((w, i) => (
                <div key={`${w.title}-${i}`} className="bw-workshop-card">
                  <div className="bw-workshop-img">
                    <img src={w.image} alt={t(w.title)} />
                  </div>
                  <p>{t(w.title)}</p>
                </div>
              ))}
            </div>
            <div className="bw-dots">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`bw-dot ${workshopIdx === idx ? 'active' : ''}`}
                  onClick={() => setWorkshopIdx(idx)}
                  aria-label={`Workshop slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Learn More About The Company Video Banner */}
      <section
        className="bw-about-video-banner"
        style={{ backgroundImage: `url(${ABOUT_CONTENT.videoBannerBg})` }}
      >
        <div className="bw-about-video-overlay">
          <h2>{t('Learn More About The Company')}</h2>
          <button
            type="button"
            className="bw-video-play-btn"
            onClick={() => setVideoOpen(true)}
            aria-label="Play company video"
          >
            <Play size={22} fill="#ffffff" color="#ffffff" />
          </button>
        </div>
      </section>

      {/* 3. Development History */}
      <section className="bw-history-section">
        <div className="bw-container">
          <Reveal>
            <h2 className="index_title bw-history-heading">{t('Development History')}</h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bw-history-layout">
            {/* Left Active Description */}
            <div className="bw-history-left">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.year}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="bw-history-active-text"
                >
                  <p>{t(activeMilestone.description)}</p>
                </motion.div>
              </AnimatePresence>
              <div className="bw-history-nav-btns">
                <button
                  type="button"
                  className={activeIdx > 0 ? 'on' : ''}
                  onClick={prevMilestone}
                  aria-label="Previous milestone"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className={activeIdx < DEVELOPMENT_MILESTONES.length - 1 ? 'on' : ''}
                  onClick={nextMilestone}
                  aria-label="Next milestone"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Right Horizontal Alternating Timeline */}
            <div className="bw-history-right">
              <div className="bw-timeline-axis" />
              <div className="bw-timeline-cols">
                {visibleMilestones.map((m) => {
                  const realIdx = DEVELOPMENT_MILESTONES.findIndex((x) => x.year === m.year);
                  const isEven = realIdx % 2 === 0;
                  const isActive = realIdx === activeIdx;
                  return (
                    <button
                      key={m.year}
                      type="button"
                      onClick={() => setActiveIdx(realIdx)}
                      className={`bw-tl-col ${isEven ? 'top-year' : 'bottom-year'} ${
                        isActive ? 'active' : ''
                      }`}
                    >
                      <div className="bw-tl-top">
                        {isEven ? (
                          <span className="bw-tl-year">{m.year}</span>
                        ) : (
                          <span className="bw-tl-snippet ellipsis_three">{t(m.description)}</span>
                        )}
                      </div>
                      <div className="bw-tl-dot">
                        <img src="/assets/images/63216a7e3c79b.png" alt="" />
                      </div>
                      <div className="bw-tl-bottom">
                        {isEven ? (
                          <span className="bw-tl-snippet ellipsis_three">{t(m.description)}</span>
                        ) : (
                          <span className="bw-tl-year">{m.year}</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Our Honor */}
      <section className="bw-honor-section">
        <div className="bw-container">
          <Reveal>
            <h2 className="index_title bw-honor-heading">{t('Our Honor')}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="bw-honor-carousel">
            <button
              type="button"
              className="bw-honor-arrow"
              onClick={() =>
                setHonorOffset((o) => (o - 1 + HONOR_CERTIFICATES.length) % HONOR_CERTIFICATES.length)
              }
              aria-label="Previous certificates"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="bw-honor-grid">
              {visibleHonors.map((cert, i) => (
                <div key={`${cert.id}-${i}`} className="bw-honor-card">
                  <img src={cert.image} alt={cert.title} />
                </div>
              ))}
            </div>

            <button
              type="button"
              className="bw-honor-arrow"
              onClick={() => setHonorOffset((o) => (o + 1) % HONOR_CERTIFICATES.length)}
              aria-label="Next certificates"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Video Modal */}
      {videoOpen && (
        <div className="bw-video-modal" onClick={() => setVideoOpen(false)}>
          <div className="bw-video-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bw-video-modal-close"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
            >
              <X size={24} />
            </button>
            <video src={ABOUT_CONTENT.videoSrc} controls autoPlay playsInline />
          </div>
        </div>
      )}
    </div>
  );
}
