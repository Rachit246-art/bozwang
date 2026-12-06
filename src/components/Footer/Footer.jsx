import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle, RefreshCw } from 'lucide-react';
import { SITE_INFO, SOCIAL_LINKS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

function generateCaptcha() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export default function Footer() {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: '', code: '' });
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [status, setStatus] = useState({ type: '', text: '' });

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (!form.message.trim()) {
      setStatus({ type: 'error', text: 'Please enter your message.' });
      return;
    }
    if (form.code.trim().toLowerCase() !== captcha.toLowerCase()) {
      setStatus({ type: 'error', text: 'Verification code does not match.' });
      refreshCaptcha();
      return;
    }
    setStatus({
      type: 'success',
      text: 'Thank you! Your inquiry has been recorded. Our team will reply to ' + form.email + ' shortly.',
    });
    setForm({ name: '', mobile: '', email: '', message: '', code: '' });
    refreshCaptcha();
  };

  return (
    <footer
      className="bw-footer"
      style={{ backgroundImage: `url(${SITE_INFO.footerBg})` }}
    >
      <div className="bw-footer-overlay">
        <div className="bw-container">
          <div className="bw-footer-top">
            {/* Left Column */}
            <div className="bw-footer-left">
              <div className="bw-footer-logo">
                <img src={SITE_INFO.footerLogo} alt="REGENATO" />
              </div>
              <p className="bw-footer-statement">
                {lang === 'hi' ? (
                  <>
                    {t('footer_statement_1')}
                    <br />
                    {t('footer_statement_2')}
                  </>
                ) : (
                  <>
                    Our company strictly follows the ISO 9000 quality standard to produce the
                    product, and has superior aftersales service and precise processing equipments in
                    first class.
                    <br />
                    Thank you for your support and attention to Regenato. Please feel free to
                    contact us for more detailed information.
                  </>
                )}
              </p>
              <div className="bw-footer-socials">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="bw-social-circle"
                  >
                    {s.icon === 'linkedin' && <span className="bw-social-txt">in</span>}
                    {s.icon === 'facebook' && <span className="bw-social-txt">f</span>}
                    {s.icon === 'youtube' && <span className="bw-social-yt">You<br/>Tube</span>}
                    {s.icon === 'tiktok' && <span className="bw-social-txt">♪</span>}
                    {s.icon === 'x' && <span className="bw-social-txt">𝕏</span>}
                    {s.icon === 'vk' && <span className="bw-social-txt">VK</span>}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column - Inquiry Form */}
            <div className="bw-footer-right">
              <form onSubmit={handleSubmit} className="bw-footer-form" noValidate>
                <div className="bw-footer-form-grid">
                  <input
                    type="text"
                    placeholder={t('Name:')}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-label="Name"
                  />
                  <input
                    type="text"
                    placeholder={t('Mobile:')}
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    aria-label="Mobile"
                  />
                  <input
                    type="email"
                    placeholder={t('E-mail:')}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-label="Email"
                  />
                  <input
                    type="text"
                    placeholder={t('Message:')}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    aria-label="Message"
                  />
                  <div className="bw-captcha-field">
                    <input
                      type="text"
                      placeholder={t('Verification code')}
                      value={form.code}
                      onChange={(e) => setForm({ ...form, code: e.target.value })}
                      aria-label="Verification code"
                    />
                    <button
                      type="button"
                      className="bw-captcha-badge"
                      onClick={refreshCaptcha}
                      title="Click to refresh code"
                    >
                      <span>{captcha.split('').join(' ')}</span>
                      <RefreshCw size={12} />
                    </button>
                  </div>
                  <button type="submit" className="bw-footer-submit">
                    {t('Submit')}
                  </button>
                </div>
                {status.text && (
                  <p className={`bw-form-status ${status.type}`}>{status.text}</p>
                )}
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="bw-footer-bottom">
            <div className="bw-footer-contact-links">
              <a href={`tel:${SITE_INFO.phone}`}>
                <Phone size={18} />
                <span>{SITE_INFO.phone}</span>
              </a>
              <a href={`mailto:${SITE_INFO.email}`}>
                <Mail size={18} />
                <span>{SITE_INFO.email}</span>
              </a>
              <a href={SITE_INFO.whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} />
                <span>WhatsApp: {SITE_INFO.mobile}</span>
              </a>
            </div>
            <div className="bw-footer-legal">
              <div>{SITE_INFO.copyright}</div>
              <div className="bw-footer-legal-links">
                <Link to="/sitemap.html">{t('Sitemap')}</Link>
                <Link to="/alltag">{t('All tags')}</Link>
                <Link to="/othercate/othername/Privacy-Policy.html">{t('Privacy Policy')}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
