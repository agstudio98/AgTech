import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
  Lock,
  Package,
  HelpCircle,
  CreditCard,
  Truck,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logoImg from '../../assets/images/Logo.png';

interface NavbarProps {
  onOpenAdminLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdminLogin }) => {
  const { cartCount, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 py-2.5 sm:py-3.5 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          isScrolled
            ? 'glass-panel py-2.5 px-4 sm:px-6 shadow-xl border-white/90 bg-white/85 backdrop-blur-xl'
            : 'bg-white/60 backdrop-blur-md py-3 px-4 sm:px-6 border border-white/70 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden group-hover:scale-105 transition-transform duration-200 flex items-center justify-center border border-slate-200 shadow-sm bg-white">
              <img
                src={logoImg}
                alt="AG Tech Logo"
                className="w-full h-full object-cover rounded-full drop-shadow-sm"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-xl tracking-tight text-slate-900 group-hover:text-[#0052FF] transition-colors leading-tight">
                AG TECH<span className="text-[#0052FF]">.</span>
              </span>
              <span className="hidden xs:block text-[9px] sm:text-[10px] font-semibold text-slate-500 tracking-wider uppercase">
                Ventas a Domicilio DTC
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('catalog')}
              className="text-sm font-semibold text-slate-700 hover:text-[#0052FF] transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Package className="w-4 h-4 text-slate-400" />
              Catálogo
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-sm font-semibold text-slate-700 hover:text-[#0052FF] transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4 text-slate-400" />
              Preguntas Frecuentes
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/80 shadow-sm text-slate-800 font-semibold text-xs sm:text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <ShoppingBag className="w-4 h-4 text-[#0052FF]" />
              <span className="hidden sm:inline">Carrito</span>
              {cartCount > 0 && (
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#0052FF] text-white text-[10px] sm:text-xs font-extrabold flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Discreet Access */}
            <button
              onClick={onOpenAdminLogin}
              title="Acceso Panel Administración"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-600 hover:text-[#0052FF] transition-colors border border-slate-200/50"
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir Menú"
              className="md:hidden p-2 rounded-xl bg-slate-100/90 text-slate-700 hover:bg-slate-200/80 transition-colors border border-slate-200/50"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#0052FF]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden md:hidden"
            >
              <div className="pt-4 pb-2 border-t border-slate-200/70 mt-3 flex flex-col gap-1.5 text-left">
                <button
                  onClick={() => scrollToSection('catalog')}
                  className="w-full px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-[#0052FF]/10 hover:text-[#0052FF] rounded-xl flex items-center justify-between transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <Package className="w-4 h-4 text-[#0052FF]" />
                    Catálogo de Productos
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  onClick={() => scrollToSection('faq')}
                  className="w-full px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-[#0052FF]/10 hover:text-[#0052FF] rounded-xl flex items-center justify-between transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#0052FF]" />
                    Preguntas Frecuentes
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <div className="pt-2 border-t border-slate-200/50 mt-1 flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsCartOpen(true);
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-[#0052FF] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Ver Carrito ({cartCount})</span>
                  </button>

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdminLogin();
                    }}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors border border-slate-200"
                  >
                    <Lock className="w-3.5 h-3.5 text-slate-600" />
                    <span>Admin</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
