import React, { useState } from 'react';
import { INDUSTRIES_SERVED } from '../../data/homeData';
import Reveal from '../Reveal/Reveal';
import './IndustriesServed.css';

function Icon3DSVG({ name }) {
  return (
    <svg viewBox="0 0 64 64" className="bw-3d-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`goldGrad-${name}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="45%" stopColor="#FDBB29" />
          <stop offset="100%" stopColor="#B87400" />
        </linearGradient>
        <linearGradient id={`steelGrad-${name}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#BFD3F2" />
          <stop offset="100%" stopColor="#587BB8" />
        </linearGradient>
        <filter id={`drop3d-${name}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="2.5" floodColor="#040B1A" floodOpacity="0.75" />
        </filter>
      </defs>

      {name === 'car' && (
        <g filter={`url(#drop3d-${name})`}>
          {/* Extruded outer rim */}
          <circle cx="32" cy="34" r="22" fill="#7a4c00" />
          <circle cx="32" cy="31" r="22" fill={`url(#goldGrad-${name})`} />
          <circle cx="32" cy="31" r="16.5" fill="#0b1e44" />
          {/* 3D spokes */}
          <path
            d="M32 14.5 L35 28 L47.5 26 L36 33 L41.5 45 L32 36 L22.5 45 L28 33 L16.5 26 L29 28 Z"
            fill={`url(#steelGrad-${name})`}
          />
          <circle cx="32" cy="31" r="6" fill={`url(#goldGrad-${name})`} />
          <circle cx="32" cy="31" r="2.5" fill="#0b1e44" />
        </g>
      )}

      {name === 'plane' && (
        <g filter={`url(#drop3d-${name})`}>
          {/* Extruded shadow layer */}
          <path
            d="M54 14 L38 24 L14 18 L10 22 L28 32 L18 42 L11 40 L8 43 L17 48 L22 57 L25 54 L23 47 L33 37 L43 55 L47 51 L41 27 L55 15 Z"
            fill="#6d4300"
            transform="translate(0, 3)"
          />
          {/* Main 3D fuselage & wings */}
          <path
            d="M54 13 L38 23 L14 17 L10 21 L28 31 L18 41 L11 39 L8 42 L17 47 L22 56 L25 53 L23 46 L33 36 L43 54 L47 50 L41 26 Z"
            fill={`url(#steelGrad-${name})`}
          />
          <path
            d="M54 13 L33 36 L28 31 L38 23 Z"
            fill={`url(#goldGrad-${name})`}
          />
        </g>
      )}

      {name === 'train' && (
        <g filter={`url(#drop3d-${name})`}>
          {/* 3D base body */}
          <rect x="16" y="12" width="32" height="36" rx="8" fill="#6d4300" transform="translate(0, 3)" />
          <rect x="16" y="10" width="32" height="36" rx="8" fill={`url(#steelGrad-${name})`} />
          {/* Windshield */}
          <rect x="20" y="15" width="24" height="13" rx="4" fill="#0b1e44" />
          <path d="M22 17 L34 17 L26 26 L22 26 Z" fill="rgba(255,255,255,0.22)" />
          {/* Gold headlights */}
          <circle cx="24" cy="37" r="3.2" fill={`url(#goldGrad-${name})`} />
          <circle cx="40" cy="37" r="3.2" fill={`url(#goldGrad-${name})`} />
          {/* Rails */}
          <path d="M18 55 L24 47 M46 55 L40 47 M15 53 L49 53" stroke={`url(#goldGrad-${name})`} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {name === 'cpu' && (
        <g filter={`url(#drop3d-${name})`}>
          {/* Pins */}
          <path
            d="M22 8 V14 M32 8 V14 M42 8 V14 M22 50 V56 M32 50 V56 M42 50 V56 M8 22 H14 M8 32 H14 M8 42 H14 M50 22 H56 M50 32 H56 M50 42 H56"
            stroke={`url(#goldGrad-${name})`}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* 3D chip extrusion */}
          <rect x="15" y="17" width="34" height="34" rx="6" fill="#3a5791" />
          <rect x="15" y="14" width="34" height="34" rx="6" fill={`url(#steelGrad-${name})`} />
          <rect x="22" y="21" width="20" height="20" rx="3" fill="#0b1e44" />
          <rect x="26" y="25" width="12" height="12" rx="2" fill={`url(#goldGrad-${name})`} />
        </g>
      )}

      {name === 'sun' && (
        <g filter={`url(#drop3d-${name})`}>
          {/* 3D extruded energy bolt */}
          <path
            d="M36 8 L16 35 H31 L26 56 L48 28 H33 Z"
            fill="#7a4c00"
            transform="translate(2, 3)"
          />
          <path
            d="M36 8 L16 35 H31 L26 56 L48 28 H33 Z"
            fill={`url(#goldGrad-${name})`}
          />
          <path
            d="M35 12 L21 33 H32 L36 12 Z"
            fill="rgba(255,255,255,0.45)"
          />
        </g>
      )}

      {name === 'heart' && (
        <g filter={`url(#drop3d-${name})`}>
          {/* 3D extruded heart */}
          <path
            d="M32 54 C32 54 11 40 11 25 C11 17 17 12 24 12 C28.2 12 31 14.3 32 16.5 C33 14.3 35.8 12 40 12 C47 12 53 17 53 25 C53 40 32 54 32 54 Z"
            fill="#6d4300"
            transform="translate(0, 3)"
          />
          <path
            d="M32 52 C32 52 11 38 11 23 C11 15 17 10 24 10 C28.2 10 31 12.3 32 14.5 C33 12.3 35.8 10 40 10 C47 10 53 15 53 23 C53 38 32 52 32 52 Z"
            fill={`url(#steelGrad-${name})`}
          />
          {/* Gold pulse line */}
          <path
            d="M17 27 H25 L28 20 L33 34 L37 24 L40 27 H47"
            fill="none"
            stroke={`url(#goldGrad-${name})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

function IndustryCard3D({ item, idx }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 16 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <Reveal delay={(idx % 3) * 0.08}>
      <article
        className="bw-ind-card"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="bw-ind-card-top">
          <div
            className="bw-3d-pedestal"
            style={{
              transform: `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="bw-3d-base" aria-hidden="true" />
            <div className="bw-3d-orb">
              <div className="bw-3d-gloss" aria-hidden="true" />
              <div className="bw-3d-icon-layer">
                <Icon3DSVG name={item.icon} />
              </div>
            </div>
          </div>
          <span className="bw-ind-num">{item.num}</span>
        </div>

        <span className="bw-ind-tag">{item.tag}</span>
        <h3 className="bw-ind-title">{item.title}</h3>
        <div className="bw-ind-divider" />
        <p className="bw-ind-desc">{item.desc}</p>
      </article>
    </Reveal>
  );
}

export default function IndustriesServed() {
  return (
    <section className="bw-ind-section">
      <div className="bw-ind-glow bw-ind-glow--gold" aria-hidden="true" />
      <div className="bw-ind-glow bw-ind-glow--blue" aria-hidden="true" />

      <div className="bw-container bw-ind-container">
        <Reveal>
          <div className="bw-ind-header">
            <div className="bw-ind-eyebrow">
              <span className="bw-ind-line" />
              <span>INDUSTRIES SERVED</span>
              <span className="bw-ind-line bw-ind-line--right" />
            </div>
            <h2 className="bw-ind-heading">
              We work in partnership with all the <b>major suppliers</b> around the world
            </h2>
          </div>
        </Reveal>

        <div className="bw-ind-grid">
          {INDUSTRIES_SERVED.map((item, idx) => (
            <IndustryCard3D key={item.id} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
