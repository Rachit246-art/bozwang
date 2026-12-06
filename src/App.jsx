import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import FloatingSidebar from './components/FloatingSidebar/FloatingSidebar';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="bw-app">
          <Header />
          <main>
            <AppRoutes />
          </main>
          <Footer />
          <FloatingSidebar />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
