import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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

const ClientPage: React.FC<{ onOpenAdminLogin: () => void }> = ({ onOpenAdminLogin }) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar onOpenAdminLogin={onOpenAdminLogin} />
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
      <Footer onOpenAdminLogin={onOpenAdminLogin} />

      {/* Cart Drawer & Checkout Flow */}
      <CartDrawer onProceedToCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      <Toast />
    </div>
  );
};

const AdminRouteGuard: React.FC<{
  isAdminLoggedIn: boolean;
  onOpenAdminLogin: () => void;
  onLogout: () => void;
}> = ({ isAdminLoggedIn, onOpenAdminLogin, onLogout }) => {
  const location = useLocation();

  useEffect(() => {
    if (!isAdminLoggedIn && location.pathname.startsWith('/admin')) {
      onOpenAdminLogin();
    }
  }, [isAdminLoggedIn, location.pathname, onOpenAdminLogin]);

  if (isAdminLoggedIn) {
    return <AdminLayout onLogout={onLogout} />;
  }

  return <Navigate to="/" replace />;
};

export function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return Boolean(
      localStorage.getItem('agtech_token') ||
      localStorage.getItem('agtech_admin_session') === 'true'
    );
  });
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);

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
              element={<ClientPage onOpenAdminLogin={() => setIsAdminLoginOpen(true)} />}
            />

            {/* Admin Dashboard Route */}
            <Route
              path="/admin/*"
              element={
                <AdminRouteGuard
                  isAdminLoggedIn={isAdminLoggedIn}
                  onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
                  onLogout={handleLogout}
                />
              }
            />

            {/* Fallback Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {/* Admin Login Modal */}
          <AdminLoginModal
            isOpen={isAdminLoginOpen}
            onClose={() => setIsAdminLoginOpen(false)}
            onSuccessLogin={() => setIsAdminLoggedIn(true)}
          />
        </BrowserRouter>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
