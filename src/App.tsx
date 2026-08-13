import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { EnquiryProvider } from './context/EnquiryContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FoodDetailDrawer } from './components/FoodDetailDrawer';
import { EnquiryModal } from './components/EnquiryModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { MobileBottomNav } from './components/MobileBottomNav';

import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { MenusPage } from './pages/MenusPage';
import { CelebrationsPage } from './pages/CelebrationsPage';
import { WeddingCateringPage } from './pages/WeddingCateringPage';
import { BirthdayCateringPage } from './pages/BirthdayCateringPage';
import { TraditionalCateringPage } from './pages/TraditionalCateringPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

// Scroll to top component on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// 404 Empty Plate Page
const NotFoundPage: React.FC = () => (
  <div className="py-32 max-w-lg mx-auto text-center space-y-6 px-4">
    <span className="font-serif text-6xl text-[#c5a059]">404</span>
    <h1 className="font-serif text-3xl font-bold text-[#fbf7ee]">
      "Looks like this plate is empty."
    </h1>
    <p className="text-xs text-[#ede7de]/70 font-sans">
      The page or menu item you are looking for has been moved or does not exist.
    </p>
    <a
      href="/"
      className="inline-block bg-[#c5a059] text-[#0b0b0d] font-semibold px-6 py-3 rounded-sm text-xs tracking-widest uppercase hover:bg-[#d4af66] transition-colors"
    >
      BACK TO THE FEAST &rarr;
    </a>
  </div>
);

export const App: React.FC = () => {
  return (
    <EnquiryProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#0b0b0d] text-[#ede7de] font-sans selection:bg-[#c5a059] selection:text-[#0b0b0d]">
          {/* Top Sticky Glass Navigation */}
          <Navbar />

          {/* Main Page Content */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/our-story" element={<OurStoryPage />} />
              <Route path="/menus" element={<MenusPage />} />
              <Route path="/celebrations" element={<CelebrationsPage />} />
              <Route path="/celebrations/weddings" element={<WeddingCateringPage />} />
              <Route path="/celebrations/birthdays" element={<BirthdayCateringPage />} />
              <Route path="/celebrations/traditional" element={<TraditionalCateringPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Drawers & Modals */}
          <FoodDetailDrawer />
          <EnquiryModal />

          {/* Floating Actions */}
          <WhatsAppButton />
          <MobileBottomNav />

          {/* Footer */}
          <Footer />
        </div>
      </Router>
    </EnquiryProvider>
  );
};

export default App;
