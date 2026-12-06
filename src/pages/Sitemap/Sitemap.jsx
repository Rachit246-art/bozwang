import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import Reveal from '../../components/Reveal/Reveal';
import { PRODUCT_CATEGORIES } from '../../data/productsData';

export default function Sitemap() {
  return (
    <div>
      <PageBanner
        title="Sitemap"
        variant="worldmap"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Sitemap' }]}
      />
      <section style={{ padding: '50px 0 80px', background: '#fff' }}>
        <div className="bw-container">
          <Reveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '32px',
              }}
            >
            <div>
              <h3 style={{ color: 'var(--site-color)', marginBottom: 14, fontSize: 18 }}>MAIN PAGES</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15 }}>
                <li><Link to="/">HOME</Link></li>
                <li><Link to="/landpage_aboutus">ABOUT US</Link></li>
                <li><Link to="/product.html">PRODUCTS</Link></li>
                <li><Link to="/news.html">NEWS</Link></li>
                <li><Link to="/othercate/othername/faq.html">FAQ</Link></li>
                <li><Link to="/status.html">STATUS</Link></li>
                <li><Link to="/contactus.html">CONTACT US</Link></li>
                <li><Link to="/alltag">ALL TAGS</Link></li>
                <li><Link to="/othercate/othername/Privacy-Policy.html">PRIVACY POLICY</Link></li>
              </ul>
            </div>

            {PRODUCT_CATEGORIES.map((cat) => (
              <div key={cat.slug}>
                <h3 style={{ color: 'var(--site-color)', marginBottom: 14, fontSize: 18 }}>
                  <Link to={`/product_category/${cat.slug}.html`}>{cat.name}</Link>
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, color: '#555' }}>
                  {cat.children?.map((sub) => (
                    <li key={sub.slug}>
                      <Link to={`/product_category/${sub.slug}.html`}>{sub.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
