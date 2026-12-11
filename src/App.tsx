import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { BagDialog, SiteFooter, SiteHeader } from "./components/SiteChrome";
import { AboutPage, CollectionPage, ContactPage, GalleryPage, HomePage } from "./pages";
import { BagProvider } from "./store/BagContext";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

function Storefront() {
  const [bagOpen, setBagOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="announcement"><p>A little more room for colour, texture, and you.</p></div>
      <SiteHeader onOpenBag={() => setBagOpen(true)} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SiteFooter />
      <BagDialog open={bagOpen} onClose={() => setBagOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BagProvider>
        <ScrollToTop />
        <Storefront />
      </BagProvider>
    </BrowserRouter>
  );
}
