import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';

export default function NotFound() {
  return (
    <div>
      <PageBanner
        title="Page Not Found"
        variant="worldmap"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: '404' }]}
      />
      <section style={{ padding: '70px 0 90px', textAlign: 'center', background: '#fff' }}>
        <div className="bw-container">
          <h2 style={{ fontSize: 48, color: 'var(--site-color)', marginBottom: 12 }}>404</h2>
          <p style={{ color: '#666', marginBottom: 24 }}>
            The page you are looking for could not be found.
          </p>
          <Link to="/" className="index_btn">
            Return Home
          </Link>
        </div>
      </section>
    </div>
  );
}
