import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Truck, CreditCard, Heart } from 'lucide-react';
import logoImg from '../../assets/images/Logo.png';

interface FooterProps {
  onOpenAdminLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminLogin }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center border border-slate-700">
                <img src={logoImg} alt="AG Tech Logo" className="w-full h-full object-cover rounded-full drop-shadow-md" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                AG TECH<span className="text-[#0052FF]">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Especialistas en ventas a domicilio de productos tecnológicos de alta gama, wearables, audio Hi-Fi y periféricos premium con entrega rápida y garantía respaldada.
            </p>
            <div className="flex items-center gap-3 text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#0052FF]" /> Garantía Directa</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-emerald-400" /> Envíos asegurados</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Navegación Rápida</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">Catálogo de Productos</a>
              </li>
              <li>
                <a href="#payments" className="hover:text-white transition-colors">Medios de Pago & Descuentos</a>
              </li>
              <li>
                <a href="#warranty" className="hover:text-white transition-colors">Política de Garantía 12M</a>
              </li>
              <li>
                <a href="#shipping" className="hover:text-white transition-colors">Cobertura de Envíos</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">Preguntas Frecuentes</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Admin & Direct Access */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Acceso Operativo</h4>
            <p className="text-xs text-slate-400">
              Módulo exclusivo de administración para control de stock, gestión de órdenes y márgenes.
            </p>
            <button
              onClick={onOpenAdminLogin}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-[#0052FF] text-white text-xs font-bold transition-all border border-slate-700 hover:border-[#0052FF]"
            >
              <Lock className="w-4 h-4" /> Ingresar al Panel Admin
            </button>
          </div>

        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} AG Tech Store. Todos los derechos reservados.</p>
          <div className="flex items-center gap-2 text-slate-500">
            <span>Desarrollado con precisión UX/UI & Glassmorphic</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
