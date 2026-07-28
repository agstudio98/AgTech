import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  CreditCard,
  ShoppingCart,
  ArrowLeft,
  Lock,
  LogOut,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import logoImg from '../../assets/images/Logo.png';
import { MetricsOverview } from './MetricsOverview';
import { ProductManagement } from './ProductManagement';
import { PaymentMethodsManager } from './PaymentMethodsManager';
import { OrderManagement } from './OrderManagement';

interface AdminLayoutProps {
  onLogout: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'payments' | 'orders'>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLeaveAdmin = () => {
    onLogout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row text-slate-900 relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#0052FF]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00D2FF]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Mobile Header Bar */}
      <div className="md:hidden p-4 glass-panel border-b border-white/80 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 font-extrabold text-base text-slate-900">
          <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center border border-slate-200">
            <img src={logoImg} alt="AG Tech Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <span>Admin Panel</span>
        </div>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 rounded-xl bg-slate-100 text-slate-700"
        >
          {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation (Glassmorphic Left Bar) */}
      <aside
        className={`
          fixed md:static inset-y-0 left-0 z-40 w-72 glass-panel border-r border-white/80 p-6 flex flex-col justify-between transition-transform duration-300 bg-white/80 backdrop-blur-xl
          ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="space-y-8 text-left">
          
          {/* Brand Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center border border-slate-200">
              <img src={logoImg} alt="AG Tech Logo" className="w-full h-full object-cover rounded-full drop-shadow-sm" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg tracking-tight text-slate-900">
                AG TECH<span className="text-[#0052FF]">.</span>
              </h2>
              <span className="text-[10px] font-extrabold uppercase text-[#0052FF] bg-[#0052FF]/10 px-2 py-0.5 rounded-full">
                ADMIN CONTROL
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <button
              onClick={() => {
                setActiveTab('overview');
                setMobileSidebarOpen(false);
              }}
              className={`w-full p-3 rounded-2xl font-bold text-xs flex items-center gap-3 transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#0052FF] text-white shadow-lg shadow-[#0052FF]/25 scale-[1.02]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Métricas & Performance</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('products');
                setMobileSidebarOpen(false);
              }}
              className={`w-full p-3 rounded-2xl font-bold text-xs flex items-center gap-3 transition-all ${
                activeTab === 'products'
                  ? 'bg-[#0052FF] text-white shadow-lg shadow-[#0052FF]/25 scale-[1.02]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Inventario & Márgenes</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('payments');
                setMobileSidebarOpen(false);
              }}
              className={`w-full p-3 rounded-2xl font-bold text-xs flex items-center gap-3 transition-all ${
                activeTab === 'payments'
                  ? 'bg-[#0052FF] text-white shadow-lg shadow-[#0052FF]/25 scale-[1.02]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Medios de Pago & Comisiones</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('orders');
                setMobileSidebarOpen(false);
              }}
              className={`w-full p-3 rounded-2xl font-bold text-xs flex items-center gap-3 transition-all ${
                activeTab === 'orders'
                  ? 'bg-[#0052FF] text-white shadow-lg shadow-[#0052FF]/25 scale-[1.02]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Registro de Ventas & Pedidos</span>
            </button>
          </nav>

        </div>

        {/* Sidebar Footer Actions */}
        <div className="pt-6 border-t border-slate-200/80 space-y-2 text-left">
          <Link
            to="/"
            className="w-full p-3 rounded-2xl font-bold text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#0052FF]" />
            <span>Volver a la Tienda Cliente</span>
          </Link>

          <button
            onClick={handleLeaveAdmin}
            className="w-full p-3 rounded-2xl font-bold text-xs text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Cerrar Sesión Admin</span>
          </button>
        </div>

      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        {activeTab === 'overview' && <MetricsOverview />}
        {activeTab === 'products' && <ProductManagement />}
        {activeTab === 'payments' && <PaymentMethodsManager />}
        {activeTab === 'orders' && <OrderManagement />}
      </main>

    </div>
  );
};
