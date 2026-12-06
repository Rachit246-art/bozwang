import React, { useState } from 'react';
import {
  ClipboardList,
  Compass,
  Wrench,
  PackageCheck,
  Ship,
  Truck,
  CheckCircle2,
  ExternalLink,
  Server,
} from 'lucide-react';
import PageBanner from '../../components/PageBanner/PageBanner';
import Reveal from '../../components/Reveal/Reveal';
import './Status.css';

// Replace this URL with your target link for the Status page
const STATUS_PORTAL_LINK = 'https://www.wire-processor.com/';

const STATUS_STEPS = [
  {
    id: 'planning',
    num: '01',
    title: 'Planning',
    badge: 'Stage 1 • Scope & Specs',
    icon: 'planning',
    summary:
      'Reviewing wire gauge, terminal drawings, production capacity targets, and custom station requirements with our engineering team.',
    highlights: ['Technical feasibility review', 'Bill of materials lock-in', 'Production schedule confirmation'],
  },
  {
    id: 'design',
    num: '02',
    title: 'Design',
    badge: 'Stage 2 • CAD & Controls',
    icon: 'design',
    summary:
      'Precision 3D mechanical CAD modeling, servo motion architecture, PLC/HMI recipe layout, and custom applicator tooling design.',
    highlights: ['3D CAD & tooling blueprint', 'Mitsubishi / servo configuration', 'CFM & CCD inspection integration'],
  },
  {
    id: 'preparing',
    num: '03',
    title: 'Preparing',
    badge: 'Stage 3 • Build & QA',
    icon: 'preparing',
    summary:
      'Machining, precision assembly, wiring, and multi-hour continuous run-off testing to verify crimp height, pull force, and cycle speed.',
    highlights: ['Precision frame & head assembly', 'Crimp force & pull-force calibration', 'Full-load burn-in inspection'],
  },
  {
    id: 'packaging',
    num: '04',
    title: 'Packaging',
    badge: 'Stage 4 • Export Protection',
    icon: 'packaging',
    summary:
      'Moisture-barrier wrapping, shock-absorbing cushioning, and heavy-duty export wooden case crating with complete manuals and spare parts.',
    highlights: ['Anti-rust & vacuum sealing', 'Reinforced wooden case crating', 'Packing list & CE certificates'],
  },
  {
    id: 'shipping',
    num: '05',
    title: 'Shipping',
    badge: 'Stage 5 • Global Freight',
    icon: 'shipping',
    summary:
      'Coordinated international air or sea freight dispatch from port, complete with customs clearance documentation and real-time transit tracking.',
    highlights: ['Port loading & bill of lading', 'Customs & export clearance', 'Live vessel / airway tracking'],
  },
  {
    id: 'out-for-delivery',
    num: '06',
    title: 'Out for Delivery',
    badge: 'Stage 6 • Final Mile',
    icon: 'delivery',
    summary:
      'Cleared local customs and loaded onto dedicated regional carrier transport for scheduled arrival directly at your manufacturing facility.',
    highlights: ['Local carrier dispatch', 'Scheduled dock arrival window', 'Pre-delivery site readiness check'],
  },
  {
    id: 'delivered',
    num: '07',
    title: 'Delivered',
    badge: 'Stage 7 • Handover & Support',
    icon: 'delivered',
    summary:
      'Safe arrival at your plant, followed by remote or on-site commissioning, operator training, and 12-month warranty & 24/7 support activation.',
    highlights: ['Equipment uncrating & setup', 'Operator training & sign-off', '12-month warranty activated'],
  },
];

function StepIcon({ name, size = 24 }) {
  const props = { size, strokeWidth: 1.85 };
  switch (name) {
    case 'planning':
      return <ClipboardList {...props} />;
    case 'design':
      return <Compass {...props} />;
    case 'preparing':
      return <Wrench {...props} />;
    case 'packaging':
      return <PackageCheck {...props} />;
    case 'shipping':
      return <Ship {...props} />;
    case 'delivery':
      return <Truck {...props} />;
    default:
      return <CheckCircle2 {...props} />;
  }
}

export default function Status() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="bw-status-page">
      <PageBanner
        title="STATUS"
        variant="worldmap"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Status' }]}
      />

      {/* Top Portal Link Section */}
      <section className="bw-status-hero">
        <div className="bw-container bw-status-hero-inner">
          <Reveal>
            <div className="bw-status-live-pill">
              <span className="bw-live-dot" />
              <span>ALL SYSTEMS OPERATIONAL</span>
            </div>

            <h2 className="bw-status-title">
              Order &amp; Production <b>Status</b> Journey
            </h2>
            <p className="bw-status-subtitle">
              Track every stage from initial engineering planning through design, preparation,
              export packaging, global shipping, and final delivery at your facility.
            </p>
          </Reveal>

          {/* Primary Clickable Portal Link Card */}
          <Reveal delay={0.1}>
            <a
              href={STATUS_PORTAL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bw-status-portal-card"
            >
              <div className="bw-portal-left">
                <div className="bw-portal-3d-badge">
                  <Server size={30} />
                </div>
                <div>
                  <span className="bw-portal-eyebrow">DIRECT PORTAL ACCESS</span>
                  <h3>Open Live Status &amp; Tracking Portal</h3>
                  <p>
                    Click anywhere on this card to open the full external status &amp; tracking
                    portal in a new tab.
                  </p>
                </div>
              </div>
              <div className="bw-portal-action">
                <span>Visit Link</span>
                <ExternalLink size={18} />
              </div>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Complete 7-Step Alternating Architectural Timeline */}
      <section className="bw-journey-section">
        <div className="bw-container">
          <Reveal>
            <div className="bw-status-section-head">
              <span>END-TO-END WORKFLOW</span>
              <h2>7-Stage Fulfillment &amp; Delivery Process</h2>
            </div>
          </Reveal>

          <div className="bw-journey-timeline">
            <div className="bw-journey-spine" aria-hidden="true" />
            {STATUS_STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              const isCurrent = idx === activeIdx;
              return (
                <Reveal
                  key={step.id}
                  direction={isLeft ? 'left' : 'right'}
                  delay={0.05}
                >
                  <div
                    className={`bw-journey-row ${isLeft ? 'is-left' : 'is-right'} ${
                      isCurrent ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <div className="bw-journey-card">
                      <div className="bw-journey-card-head">
                        <span className="bw-journey-badge">{step.badge}</span>
                        <span className="bw-journey-num">{step.num}</span>
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.summary}</p>
                      <div className="bw-journey-tags">
                        {step.highlights.map((h) => (
                          <span key={h}>{h}</span>
                        ))}
                      </div>
                    </div>

                    <div className="bw-journey-center-node">
                      <div className="bw-journey-3d-orb">
                        <StepIcon name={step.icon} size={22} />
                      </div>
                    </div>

                    <div className="bw-journey-spacer" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
