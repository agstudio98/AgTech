import React, { useState, useEffect } from 'react';
import { ShoppingBag, Shield, Zap, Search, Menu, X, ChevronRight, Lock } from 'lucide-react';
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
      setIsScrolled(window.scrollY > 20);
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
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          isScrolled
            ? 'glass-panel py-3 px-5 shadow-lg border-white/80'
            : 'bg-white/40 backdrop-blur-md py-3.5 px-6 border border-white/60'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-11 h-11 rounded-full overflow-hidden group-hover:scale-105 transition-transform duration-200 flex items-center justify-center border border-slate-200">
              <img src={logoImg} alt="AG Tech Logo" className="w-full h-full object-cover rounded-full drop-shadow-md" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-[#0052FF] transition-colors">
                AG TECH<span className="text-[#0052FF]">.</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-500 tracking-wider -mt-1 uppercase">
                Ventas a Domicilio DTC
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('catalog')}
              className="text-sm font-semibold text-slate-700 hover:text-[#0052FF] transition-colors cursor-pointer"
            >
              Catálogo
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-sm font-semibold text-slate-700 hover:text-[#0052FF] transition-colors cursor-pointer"
            >
              Preguntas Frecuentes
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/80 hover:bg-white border border-slate-200/80 shadow-sm text-slate-800 font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <ShoppingBag className="w-4 h-4 text-[#0052FF]" />
              <span className="hidden sm:inline">Carrito</span>
              {cartCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#0052FF] text-white text-xs font-extrabold flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Discreet Access */}
            <button
              onClick={onOpenAdminLogin}
              title="Acceso Administración"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-600 hover:text-[#0052FF] transition-colors border border-slate-200/50"
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 border-t border-slate-200/60 mt-3 flex flex-col gap-2">
            <button
              onClick={() => scrollToSection('catalog')}
              className="text-left px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100/70 rounded-xl flex items-center justify-between transition-colors"
            >
              <span>Catálogo</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-left px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100/70 rounded-xl flex items-center justify-between transition-colors"
            >
              <span>Preguntas Frecuentes</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
