import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import Reveal from '../../components/Reveal/Reveal';
import { SEO_TAGS } from '../../data/extraData';

export default function AllTags() {
  return (
    <div>
      <PageBanner
        title="All Tags"
        variant="worldmap"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'All tags' }]}
      />
      <section style={{ padding: '50px 0 80px', background: '#fff' }}>
        <div className="bw-container">
          <Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {SEO_TAGS.map((tag) => (
              <Link
                key={tag.label}
                to={`/product.html?q=${encodeURIComponent(tag.label)}`}
                style={{
                  border: '1px solid #d9e1ef',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  fontSize: '14px',
                  color: '#333',
                  background: '#f8f9fc',
                }}
              >
                {tag.label}
              </Link>
            ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
