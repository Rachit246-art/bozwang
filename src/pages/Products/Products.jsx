import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Search } from 'lucide-react';
import PageBanner from '../../components/PageBanner/PageBanner';
import ProductSidebar from '../../components/ProductSidebar/ProductSidebar';
import ProductCard from '../../components/ProductCard/ProductCard';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../../data/productsData';
import { useLanguage } from '../../context/LanguageContext';
import Reveal from '../../components/Reveal/Reveal';
import './Products.css';

export default function Products() {
  const { t } = useLanguage();
  const { categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [viewMode, setViewMode] = useState('grid');

  const activeCategoryObj = useMemo(() => {
    if (!categorySlug) return null;
    for (const cat of PRODUCT_CATEGORIES) {
      if (cat.slug === categorySlug) return { ...cat, parent: null };
      const sub = cat.children?.find((c) => c.slug === categorySlug);
      if (sub) return { ...sub, intro: cat.intro, parent: cat };
    }
    return null;
  }, [categorySlug]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;
    if (categorySlug) {
      const matched = list.filter(
        (p) => p.category === categorySlug || p.subcategory === categorySlug
      );
      if (matched.length > 0) list = matched;
    }
    const q = (searchParams.get('q') || query).trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.summary && p.summary.toLowerCase().includes(q))
      );
    }
    return list;
  }, [categorySlug, searchParams, query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
  };

  const pageTitle = activeCategoryObj ? activeCategoryObj.name : 'Products Center';
  const breadcrumbs = [{ label: 'Home', path: '/' }, { label: 'Products', path: '/product.html' }];
  if (activeCategoryObj) {
    if (activeCategoryObj.parent) {
      breadcrumbs.push({
        label: activeCategoryObj.parent.name,
        path: `/product_category/${activeCategoryObj.parent.slug}.html`,
      });
    }
    breadcrumbs.push({ label: activeCategoryObj.name });
  }

  return (
    <div className="bw-products-page">
      <PageBanner title={pageTitle} breadcrumbs={breadcrumbs} variant="worldmap" />

      <section className="bw-products-body">
        <div className="bw-container bw-products-layout">
          <ProductSidebar activeSlug={categorySlug} />

          <div className="bw-products-main">
            <div className="bw-products-topbar">
              <div className="bw-products-heading">
                <span className="bw-heading-bar" />
                <h2>{activeCategoryObj ? t(activeCategoryObj.name) : t('All Products')}</h2>
              </div>
              <div className="bw-view-toggles">
                <button
                  type="button"
                  className={viewMode === 'grid' ? 'active' : ''}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                >
                  <LayoutGrid size={18} />
                </button>
                <button
                  type="button"
                  className={viewMode === 'list' ? 'active' : ''}
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                >
                  <List size={18} />
                </button>
              </div>
            </div>

            {activeCategoryObj?.intro && (
              <p className="bw-category-intro">{activeCategoryObj.intro}</p>
            )}

            <form className="bw-products-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder={t('Product Search')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" aria-label="Search products">
                <Search size={18} color="#ffffff" />
              </button>
            </form>

            {filteredProducts.length === 0 ? (
              <div className="bw-no-products">
                No products matched your search. Try another keyword or browse all products.
              </div>
            ) : (
              <div className={`bw-products-grid ${viewMode === 'list' ? 'is-list' : ''}`}>
                {filteredProducts.map((product, idx) => (
                  <Reveal key={product.slug} delay={(idx % 3) * 0.06}>
                    <ProductCard product={product} viewMode={viewMode} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
