import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { TopUtilityBar } from './components/TopUtilityBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MiniCartDrawer } from './components/MiniCartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { ToastContainer } from './components/ToastContainer';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { InitialLoader } from './components/InitialLoader';
import { PageTransition } from './components/PageTransition';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useLenis } from './hooks/useLenis';
import { useStore } from './store/useStore';

function AppShell() {
  const location = useLocation();
  const hydrateFromServer = useStore((s) => s.hydrateFromServer);
  useLenis();

  useEffect(() => {
    void hydrateFromServer();
  }, [hydrateFromServer]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <InitialLoader />
      <ScrollProgressBar />

      <TopUtilityBar />
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              }
            />
            <Route
              path="/tienda"
              element={
                <PageTransition>
                  <ShopPage />
                </PageTransition>
              }
            />
            <Route
              path="/categoria/:slug"
              element={
                <PageTransition>
                  <ShopPage />
                </PageTransition>
              }
            />
            <Route
              path="/producto/:slug"
              element={
                <PageTransition>
                  <ProductDetailPage />
                </PageTransition>
              }
            />
            <Route
              path="/carrito"
              element={
                <PageTransition>
                  <CartPage />
                </PageTransition>
              }
            />
            <Route
              path="/checkout"
              element={
                <PageTransition>
                  <CheckoutPage />
                </PageTransition>
              }
            />
            <Route
              path="/favoritos"
              element={
                <PageTransition>
                  <FavoritesPage />
                </PageTransition>
              }
            />
            <Route
              path="/nosotros"
              element={
                <PageTransition>
                  <AboutPage />
                </PageTransition>
              }
            />
            <Route
              path="/contacto"
              element={
                <PageTransition>
                  <ContactPage />
                </PageTransition>
              }
            />
            <Route
              path="/admin"
              element={
                <PageTransition>
                  <AdminPage />
                </PageTransition>
              }
            />
            <Route
              path="*"
              element={
                <PageTransition>
                  <NotFoundPage />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Global Overlays */}
      <MiniCartDrawer />
      <QuickViewModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
