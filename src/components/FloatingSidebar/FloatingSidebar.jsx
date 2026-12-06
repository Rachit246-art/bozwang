import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, UserPlus, ArrowUpToLine } from 'lucide-react';
import { SITE_INFO } from '../../data/siteData';
import './FloatingSidebar.css';

export default function FloatingSidebar() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bw-floating-sidebar" aria-label="Quick contact actions">
      <a
        href={SITE_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bw-float-btn"
        title="WhatsApp"
      >
        <MessageCircle size={20} />
        <span className="bw-float-mobile-label">Tel</span>
        <span className="bw-float-tooltip">WhatsApp: {SITE_INFO.mobile}</span>
      </a>
      <a
        href={`mailto:${SITE_INFO.email}`}
        className="bw-float-btn"
        title="Email"
      >
        <Mail size={20} />
        <span className="bw-float-mobile-label">E-mail</span>
        <span className="bw-float-tooltip">{SITE_INFO.email}</span>
      </a>
      <Link
        to="/contactus.html#zixun"
        className="bw-float-btn"
        title="Inquiry"
      >
        <UserPlus size={20} />
        <span className="bw-float-mobile-label">Contact</span>
        <span className="bw-float-tooltip">Inquiry</span>
      </Link>
      <button
        type="button"
        onClick={scrollToTop}
        className="bw-float-btn"
        title="Back to Top"
        aria-label="Back to Top"
      >
        <ArrowUpToLine size={20} />
        <span className="bw-float-mobile-label">Top</span>
      </button>
    </div>
  );
}
