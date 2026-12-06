import React from 'react';
import { Phone, Mail, MessageCircle, Send, MapPin, ExternalLink } from 'lucide-react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { SITE_INFO, SOCIAL_LINKS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';
import Reveal from '../../components/Reveal/Reveal';
import './Contact.css';

const SOCIAL_COLORS = {
  linkedin: '#0077b5',
  facebook: '#1877f2',
  youtube: '#ff0000',
  tiktok: '#000000',
  x: '#000000',
};

const CONTACT_DETAILS = {
  direct: '+91 81309 81982',
  phone: '+91 120 433 7663',
  whatsappHref: 'https://api.whatsapp.com/send?phone=918130981982&text=Hello',
  emails: ['sanjay@regenato.com', 'info@regenato.com'],
  units: [
    {
      name: 'NOIDA',
      address: 'B-92, Sector 65, Noida 201 301, UP, India',
      mapEmbed:
        'https://maps.google.com/maps?q=B-92,+Sector+65,+Noida,+Uttar+Pradesh+201301,+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=B-92,+Sector+65,+Noida,+Uttar+Pradesh+201301,+India',
    },
    {
      name: 'HARIDWAR',
      address: 'Plot#5, Sector IIDC, IIE, Ranipur, Haridwar',
      mapEmbed:
        'https://maps.google.com/maps?q=Sector+IIDC,+IIE,+Ranipur,+Haridwar,+Uttarakhand,+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=Plot+5,+Sector+IIDC,+IIE,+Ranipur,+Haridwar,+India',
    },
  ],
};

export default function Contact() {
  const { t } = useLanguage();
  return (
    <div className="bw-contact-page">
      <PageBanner
        title="CONTACT US"
        variant="worldmap"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bw-contact-top" id="zixun">
        <div className="bw-container bw-contact-3col">
          {/* Left Column: Company Info + Social + Manufacturing Units */}
          <Reveal direction="left" className="bw-contact-intro">
            <h2>Competent Crimping Machinery Pvt. Ltd. (Regenato)</h2>
            <p className="bw-contact-lead">
              Would you like to discuss a project? We have a complete range of products and
              accessories to fulfil your need.
            </p>

            <div className="bw-contact-social-title">{t('Find Us on Social Media')}</div>
            <div className="bw-contact-socials">
              {SOCIAL_LINKS.slice(0, 5).map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  style={{ backgroundColor: SOCIAL_COLORS[s.icon] || 'var(--site-color)' }}
                >
                  {s.icon === 'linkedin' && 'in'}
                  {s.icon === 'facebook' && 'f'}
                  {s.icon === 'youtube' && '▶'}
                  {s.icon === 'tiktok' && '♪'}
                  {s.icon === 'x' && '𝕏'}
                </a>
              ))}
            </div>

            <div className="bw-global-offices-block">
              <h3>Our Manufacturing Units</h3>
              {CONTACT_DETAILS.units.map((unit) => (
                <div key={unit.name} className="bw-office-item">
                  <h4>{unit.name}</h4>
                  <p>
                    {t('Address:')} {unit.address}
                  </p>
                  <p>
                    {t('Telephone:')} {CONTACT_DETAILS.direct} / {CONTACT_DETAILS.phone}
                  </p>
                  <p>
                    {t('Email:')}{' '}
                    <a href={`mailto:${CONTACT_DETAILS.emails[0]}`}>
                      {CONTACT_DETAILS.emails[0]}
                    </a>
                    ,{' '}
                    <a href={`mailto:${CONTACT_DETAILS.emails[1]}`}>
                      {CONTACT_DETAILS.emails[1]}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Middle Column: 01 Contact + 02 WhatsApp */}
          <Reveal direction="up" delay={0.1} className="bw-contact-col bw-contact-col--stagger">
            <div className="bw-contact-card bw-contact-card--blue">
              <div className="bw-card-top">
                <Phone size={26} />
                <span className="bw-card-num">01</span>
              </div>
              <h3>{t('Contact')}</h3>
              <p>{t('For prompt quotation support and after-sales services, please contact')}</p>
              <div className="bw-card-highlight">
                <div>
                  Direct:{' '}
                  <a href={`tel:${CONTACT_DETAILS.direct.replace(/\s+/g, '')}`}>
                    {CONTACT_DETAILS.direct}
                  </a>
                </div>
                <div>
                  Phone:{' '}
                  <a href={`tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`}>
                    {CONTACT_DETAILS.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="bw-contact-card bw-contact-card--white">
              <div className="bw-card-top">
                <MessageCircle size={26} />
                <span className="bw-card-num">02</span>
              </div>
              <h3>WhatsApp</h3>
              <p>
                Would you like to discuss a project? Connect with us directly on WhatsApp for quick
                support:
              </p>
              <div className="bw-card-highlight">
                <a
                  href={CONTACT_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CONTACT_DETAILS.direct}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: 03 Email + 04 Address */}
          <Reveal direction="right" delay={0.15} className="bw-contact-col">
            <div className="bw-contact-card bw-contact-card--white">
              <div className="bw-card-top">
                <Mail size={26} />
                <span className="bw-card-num">03</span>
              </div>
              <h3>{t('Email')}</h3>
              <p>
                {t(
                  'For business inquiries, please email us and kindly include your company name and country. We will reply as soon as possible.'
                )}
              </p>
              <div className="bw-card-highlight">
                {CONTACT_DETAILS.emails.map((email) => (
                  <div key={email}>
                    <a href={`mailto:${email}`}>{email}</a>
                  </div>
                ))}
              </div>
            </div>

            <div className="bw-contact-card bw-contact-card--blue">
              <div className="bw-card-top">
                <Send size={26} />
                <span className="bw-card-num">04</span>
              </div>
              <h3>{t('Address')}</h3>
              <div className="bw-card-address">
                {CONTACT_DETAILS.units.map((u) => (
                  <p key={u.name} style={{ marginBottom: 10 }}>
                    <strong>{u.name}:</strong> {u.address}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Manufacturing Unit Maps */}
      <section className="bw-map-section">
        <div className="bw-container">
          <Reveal>
            <div className="bw-units-maps-grid">
            {CONTACT_DETAILS.units.map((u) => (
              <div key={u.name} className="bw-unit-map-card">
                <div className="bw-unit-map-header">
                  <div className="bw-unit-map-info">
                    <span className="bw-unit-pin">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <h4>{u.name}</h4>
                      <p>{u.address}</p>
                    </div>
                  </div>
                  <a
                    href={u.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bw-unit-directions-btn"
                  >
                    Directions <ExternalLink size={14} />
                  </a>
                </div>
                <iframe
                  title={`${u.name} Factory Location Map`}
                  src={u.mapEmbed}
                  className="bw-map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
