import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/client/Navbar';
import { Hero } from './components/client/Hero';
import { Catalog } from './components/client/Catalog';
import { ValueProps } from './components/client/ValueProps';
import { FAQSection } from './components/client/FAQSection';
import { Footer } from './components/client/Footer';
import { CartDrawer } from './components/client/CartDrawer';
import { CheckoutModal } from './components/client/CheckoutModal';
import { Toast } from './components/ui/Toast';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminLayout } from './components/admin/AdminLayout';

import type { Product } from './types';

const AdminRouteGuard: React.FC<{ isAdminLoggedIn: boolean; onLogout: () => void }> = ({ isAdminLoggedIn, onLogout }) => (
  isAdminLoggedIn ? <AdminLayout onLogout={onLogout} /> : <Navigate to="/acceso-privado-agtech" replace />
);

const AdminAccessRoute: React.FC<{ onClose: () => void; onSuccessLogin: () => void }> = ({ onClose, onSuccessLogin }) => (
  <AdminLoginModal isOpen onClose={onClose} onSuccessLogin={onSuccessLogin} />
);
const ClientPage: React.FC = () => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <Hero onSelectProduct={(prod) => setSelectedProductForModal(prod)} />
        <Catalog
          selectedProductForModal={selectedProductForModal}
          onCloseProductModal={() => setSelectedProductForModal(null)}
          onSelectProduct={(prod) => setSelectedProductForModal(prod)}
        />
        <ValueProps />
        <FAQSection />
      </main>
      <Footer />

      {/* Cart Drawer & Checkout Flow */}
      <CartDrawer onProceedToCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      <Toast />
    </div>
  );
};

export function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return Boolean(
      localStorage.getItem('agtech_token') ||
      localStorage.getItem('agtech_admin_session') === 'true'
    );
  });

  const handleLogout = () => {
    localStorage.removeItem('agtech_admin_session');
    localStorage.removeItem('agtech_token');
    setIsAdminLoggedIn(false);
  };

  return (
    <ProductProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Client Storefront Route */}
            <Route
              path="/"
              element={<ClientPage />}
            />

            {/* Admin Dashboard Route */}
            <Route
              path="/admin/*"
              element={
                <AdminRouteGuard isAdminLoggedIn={isAdminLoggedIn} onLogout={handleLogout} />
              }
            />

            <Route
              path="/acceso-privado-agtech"
              element={isAdminLoggedIn
                ? <Navigate to="/admin" replace />
                : <AdminAccessRoute onClose={() => window.location.assign('/')} onSuccessLogin={() => setIsAdminLoggedIn(true)} />}
            />

            {/* Fallback Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

        </BrowserRouter>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
