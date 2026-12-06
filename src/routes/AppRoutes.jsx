import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import Products from '../pages/Products/Products';
import ProductDetail from '../pages/ProductDetail/ProductDetail';
import News from '../pages/News/News';
import NewsDetail from '../pages/NewsDetail/NewsDetail';
import FAQ from '../pages/FAQ/FAQ';
import Status from '../pages/Status/Status';
import Contact from '../pages/Contact/Contact';
import Sitemap from '../pages/Sitemap/Sitemap';
import AllTags from '../pages/AllTags/AllTags';
import PrivacyPolicy from '../pages/PrivacyPolicy/PrivacyPolicy';
import NotFound from '../pages/NotFound/NotFound';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function AppRoutes() {
  const { pathname } = useLocation();
  return (
    <>
      <ScrollToTop />
      <motion.div
        key={pathname}
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/landpage_aboutus" element={<About />} />
          <Route path="/product.html" element={<Products />} />
          <Route path="/product_category/:categorySlug.html" element={<Products />} />
          <Route path="/Product/:slug.html" element={<ProductDetail />} />
          <Route path="/news.html" element={<News />} />
          <Route path="/new_detail/:slug.html" element={<NewsDetail />} />
          <Route path="/othercate/othername/faq.html" element={<FAQ />} />
          <Route path="/status.html" element={<Status />} />
          <Route path="/status" element={<Status />} />
          <Route path="/contactus.html" element={<Contact />} />
          <Route path="/sitemap.html" element={<Sitemap />} />
          <Route path="/alltag" element={<AllTags />} />
          <Route path="/othercate/othername/Privacy-Policy.html" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </>
  );
}
