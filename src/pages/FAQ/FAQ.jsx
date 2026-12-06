import React from 'react';
import { Headphones, Phone, Wrench, Monitor, Rocket, PhoneCall } from 'lucide-react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { AFTER_SERVICE_ITEMS, FAQ_ITEMS } from '../../data/faqData';
import { useLanguage } from '../../context/LanguageContext';
import Reveal from '../../components/Reveal/Reveal';
import './FAQ.css';

function ServiceIcon({ name }) {
  switch (name) {
    case 'headset':
      return <Headphones size={34} />;
    case 'phone':
      return <Phone size={34} />;
    case 'wrench':
      return <Wrench size={34} />;
    case 'monitor':
      return <Monitor size={34} />;
    case 'rocket':
      return <Rocket size={34} />;
    default:
      return <PhoneCall size={34} />;
  }
}

export default function FAQ() {
  const { t } = useLanguage();
  return (
    <div className="bw-faq-page">
      <PageBanner title="FAQ" variant="worldmap" />

      <section className="bw-faq-service">
        <div className="bw-container">
          <Reveal>
            <h2 className="bw-faq-service-heading">{t('How to doing the after service?')}</h2>
          </Reveal>

          <div className="bw-service-grid">
            {AFTER_SERVICE_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div
                  className={`bw-service-card ${idx % 2 === 1 ? 'is-alt' : ''}`}
                >
                  <div className="bw-service-icon-box">
                    <ServiceIcon name={item.icon} />
                  </div>
                  <p>{t(item.title)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bw-faq-qa-section">
        <div className="bw-container bw-faq-cards-wrap">
          {FAQ_ITEMS.map((item, idx) => {
            const reversed = idx % 2 === 1;
            const questionBox = (
              <div className="bw-faq-q-box">
                <span className="bw-faq-q-watermark" aria-hidden="true">Q</span>
                <h3>{t(item.q)}</h3>
              </div>
            );
            const answerBox = (
              <div className="bw-faq-a-box">
                <span
                  className={`bw-faq-quote-watermark ${reversed ? 'left' : 'right'}`}
                  aria-hidden="true"
                >
                  {reversed ? '“' : '”'}
                </span>
                <p>{t(item.a)}</p>
              </div>
            );
            return (
              <Reveal
                key={item.q}
                direction={reversed ? 'right' : 'left'}
                delay={idx * 0.06}
              >
                <div className={`bw-faq-split-card ${reversed ? 'is-reversed' : ''}`}>
                  {reversed ? (
                    <>
                      {answerBox}
                      {questionBox}
                    </>
                  ) : (
                    <>
                      {questionBox}
                      {answerBox}
                    </>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
