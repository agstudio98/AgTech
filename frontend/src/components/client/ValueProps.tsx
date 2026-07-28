import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CreditCard, MessageSquare, CheckCircle, QrCode, Banknote, Clock, Award, HelpCircle } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

export const ValueProps: React.FC = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3.5 py-1.5 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-extrabold tracking-wider uppercase mb-3 inline-block">
            El Respaldo AG Tech
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Transparencia, Garantía y Pagos Flexibles
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Diseñamos una experiencia de compra directa donde sabes exactamente lo que compras, sin sorpresas ni letra chica.
          </p>
        </div>

        {/* Grid 4 Value Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* Banner 1: Checkout & Pagos */}
          <GlassCard id="payments" className="p-6 flex flex-col justify-between h-full bg-white/80">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#0052FF]/10 text-[#0052FF] flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Medios de Pago Flexibles</h3>
              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                Elige la opción que mejor se adapte a ti. Disfruta de un 10% OFF automático al pagar por Transferencia o Efectivo.
              </p>
            </div>

            {/* Mini Payment Pills */}
            <div className="space-y-2 border-t border-slate-200/60 pt-3 text-xs">
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 font-semibold text-slate-700">
                <span className="flex items-center gap-1.5"><Banknote className="w-4 h-4 text-emerald-500" /> Transferencia / CBU</span>
                <span className="text-emerald-600 font-bold">-10% OFF</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 font-semibold text-slate-700">
                <span className="flex items-center gap-1.5"><QrCode className="w-4 h-4 text-[#0052FF]" /> Mercado Pago & QR</span>
                <span className="text-slate-500">En segundos</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 font-semibold text-slate-700">
                <span className="flex items-center gap-1.5"><Banknote className="w-4 h-4 text-amber-500" /> Efectivo en Mano</span>
                <span className="text-emerald-600 font-bold">-10% OFF</span>
              </div>
            </div>
          </GlassCard>

          {/* Banner 2: Garantía Directa */}
          <GlassCard id="warranty" className="p-6 flex flex-col justify-between h-full bg-white/80 border-[#0052FF]/30">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#0052FF] text-white flex items-center justify-center mb-4 shadow-lg shadow-[#0052FF]/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="px-2.5 py-0.5 rounded-md bg-[#0052FF]/10 text-[#0052FF] text-[10px] font-extrabold tracking-wider uppercase mb-2 inline-block">
                PROTECCIÓN 100%
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">100% GARANTÍA DIRECTA</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Prueba tu producto al recibirlo. Te ofrecemos 30 días de cambio directo sin preguntas y 12 meses de garantía oficial AG Tech.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/60 text-xs font-semibold text-slate-700 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-600">
                <CheckCircle className="w-4 h-4" /> 30 días cambio inmediato
              </div>
              <div className="flex items-center gap-2 text-[#0052FF]">
                <CheckCircle className="w-4 h-4" /> 12 Meses cobertura total
              </div>
            </div>
          </GlassCard>

          {/* Banner 3: Atención Humana Personalizada */}
          <GlassCard className="p-6 flex flex-col justify-between h-full bg-white/80">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Atención 1 a 1 Humana</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Olvídate de los bots frustrantes. Te atiende un especialista por WhatsApp para asesorarte antes y después de tu compra.
              </p>
            </div>

            {/* Chat Mock Snippet */}
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-xs">
              <div className="flex items-center gap-2 mb-1 text-emerald-900 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Equipo AG Tech en línea</span>
              </div>
              <p className="text-slate-600 italic text-[11px]">
                "¡Hola! ¿Dudas con la compatibilidad de tus auriculares? Te ayudamos ya."
              </p>
            </div>
          </GlassCard>

          {/* Banner 4: Transparencia Total */}
          <GlassCard className="p-6 flex flex-col justify-between h-full bg-white/80">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Precios Sin Sorpresas</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Transparencia absoluta. El precio publicado es el precio final. Sin cargos ocultos de procesamiento al finalizar tu compra.
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-slate-700 font-semibold border-t border-slate-200/60 pt-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#0052FF]" /> IVA e Impuestos incluidos
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#0052FF]" /> Desglose claro de envío
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#0052FF]" /> Facturación transparente
              </div>
            </div>
          </GlassCard>

        </div>

        {/* Shipping & Delivery Coverage Banner */}
        <div id="shipping" className="glass-panel p-8 rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-[#0052FF]/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 text-left">
            <div className="lg:col-span-8 space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#0052FF] text-white text-xs font-bold uppercase tracking-wider">
                COBERTURA NACIONAL
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Despachamos tu pedido en menos de 24 horas
              </h3>
              <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                En CABA y GBA entregamos en el día con nuestra flota de mensajería privada. Para todo el país contamos con envíos asegurados Andreani y Correo Argentino con código de seguimiento en vivo.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#00D2FF]" />
                <div>
                  <p className="text-white font-bold">Entrega Express CABA / GBA</p>
                  <p className="text-slate-300 text-[11px]">Recibes hoy comprando antes de las 14hs</p>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-white font-bold">Envío 100% Asegurado</p>
                  <p className="text-slate-300 text-[11px]">Reposición inmediata ante cualquier contingencia</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
