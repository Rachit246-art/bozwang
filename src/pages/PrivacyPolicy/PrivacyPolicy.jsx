import React from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import Reveal from '../../components/Reveal/Reveal';

export default function PrivacyPolicy() {
  return (
    <div>
      <PageBanner
        title="Privacy Policy"
        variant="worldmap"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Privacy Policy' }]}
      />
      <section style={{ padding: '50px 0 80px', background: '#fff' }}>
        <div className="bw-container" style={{ maxWidth: 960, lineHeight: 1.85, color: '#555' }}>
          <Reveal>
            <h2 style={{ color: 'var(--site-color)', marginBottom: 16 }}>Introduction and overview</h2>
          <p style={{ marginBottom: 16 }}>
            Competent Crimping Machinery Pvt. Ltd. respects your privacy and is committed
            to protecting personal information you share when submitting product inquiries,
            requesting quotations, or contacting our regional offices.
          </p>
          <h3 style={{ color: '#333', margin: '24px 0 10px' }}>1. Information We Collect</h3>
          <p style={{ marginBottom: 16 }}>
            When you use our inquiry forms, we collect only the contact details you voluntarily
            provide, such as your name, mobile number, email address, and project message.
          </p>
          <h3 style={{ color: '#333', margin: '24px 0 10px' }}>2. How We Use Information</h3>
          <p style={{ marginBottom: 16 }}>
            Your contact information is used solely to respond to technical consultations, provide
            machinery quotations, and coordinate after-sales support. We do not sell or rent your
            personal data to third parties.
          </p>
          <h3 style={{ color: '#333', margin: '24px 0 10px' }}>3. Data Management &amp; Deletion</h3>
          <p>
            You may request access to, correction of, or deletion of your inquiry data at any time
            by emailing <a href="mailto:bwgm1@wire-processor.com" style={{ color: 'var(--site-color)' }}>bwgm1@wire-processor.com</a>.
          </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
