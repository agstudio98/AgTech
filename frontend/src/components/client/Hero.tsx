import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Truck, Star, ArrowRight, CheckCircle2, Sparkles, ShoppingBag } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { useProductContext } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../types';

interface HeroProps {
  onSelectProduct?: (product: Product) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectProduct }) => {
  const { products } = useProductContext();
  const { addToCart } = useCart();

  // Find featured product (tag "MÁS VENDIDO" or first product in catalog)
  const featuredProduct = products.find((p) => p.tag === 'MÁS VENDIDO') || products[0];

  const scrollToCatalog = () => {
    const catalogEl = document.getElementById('catalog');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFaq = () => {
    const faqEl = document.getElementById('faq');
    faqEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-28 sm:pt-36 md:pt-40 pb-16 md:pb-24 overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#0052FF]/20 via-[#00D2FF]/25 to-transparent rounded-full blur-[110px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-40 right-10 w-[300px] h-[300px] bg-[#0052FF]/15 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Badges Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-2"
            >
              <Badge variant="glass" icon={<Zap className="w-3.5 h-3.5 text-[#0052FF]" />}>
                100% Seguro y Transparente
              </Badge>
              <Badge variant="glass" icon={<Truck className="w-3.5 h-3.5 text-emerald-500" />}>
                Ventas y Envíos a Domicilio
              </Badge>
              <Badge variant="glass" icon={<ShieldCheck className="w-3.5 h-3.5 text-[#0052FF]" />}>
                Garantía Directa
              </Badge>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]"
            >
              Tecnología Premium <br />
              <span className="bg-gradient-to-r from-[#0052FF] via-[#0088CC] to-[#00D2FF] bg-clip-text text-transparent">
                Directo a tu Domicilio.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed"
            >
              En <strong className="text-slate-900 font-semibold">AG Tech</strong> somos especialistas en ventas a domicilio de gadgets y productos tecnológicos de alta gama. Precios sin intermediarios, envíos express a tu puerta y garantía directa.
            </motion.p>

            {/* Action Buttons & Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2"
            >
              <button
                onClick={scrollToCatalog}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#0052FF] text-white font-bold text-base shadow-xl shadow-[#0052FF]/25 hover:bg-[#0043D6] hover:shadow-2xl hover:shadow-[#0052FF]/40 active:scale-[0.98] transition-all duration-200 overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToFaq}
                className="px-6 py-4 rounded-2xl glass-panel text-slate-800 font-semibold text-base hover:bg-white border-white/90 transition-all text-center cursor-pointer"
              >
                Preguntas Frecuentes
              </button>
            </motion.div>

            {/* Micro Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 flex items-center gap-6 border-t border-slate-200/60 w-full"
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-2 text-sm font-bold text-slate-800">4.9/5.0</span>
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Más de <span className="font-bold text-slate-800">1,500+ clientes</span> satisfechos en todo el país.
              </div>
            </motion.div>
          </div>

          {/* Right Visual Showcase (Glass Showcase Card) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Featured Floating Card */}
            {featuredProduct && (
              <div className="glass-panel p-6 rounded-3xl relative z-10 shadow-2xl border-white/90">
                
                {/* Card Top Pill */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-extrabold flex items-center gap-1 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" /> Catálogo Destacado
                  </span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    {featuredProduct.stock > 0 ? 'STOCK DISPONIBLE' : 'AGOTADO'}
                  </span>
                </div>

                {/* Product Preview Image */}
                <div
                  onClick={() => {
                    if (onSelectProduct) {
                      onSelectProduct(featuredProduct);
                    } else {
                      scrollToCatalog();
                    }
                  }}
                  className="relative rounded-2xl overflow-hidden mb-5 bg-slate-900 group cursor-pointer"
                >
                  <img
                    src={featuredProduct.images[0]}
                    alt={featuredProduct.name}
                    className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                    <div className="pr-2">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#0052FF] mb-1 inline-block">
                        {featuredProduct.category}
                      </span>
                      <h3 className="font-bold text-lg leading-tight line-clamp-1">{featuredProduct.name}</h3>
                      <p className="text-xs text-slate-300 line-clamp-1">{featuredProduct.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-extrabold text-xl text-[#00D2FF]">
                        ${featuredProduct.price.toLocaleString('es-AR')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Key Highlights list */}
                {featuredProduct.specs && featuredProduct.specs.length > 0 && (
                  <div className="grid grid-cols-2 gap-3 text-xs font-medium text-slate-700 mb-4">
                    {featuredProduct.specs.slice(0, 2).map((spec, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0052FF] shrink-0" />
                        <span className="truncate">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Direct Action Buttons */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => {
                      if (onSelectProduct) {
                        onSelectProduct(featuredProduct);
                      } else {
                        scrollToCatalog();
                      }
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    Ver en Catálogo
                  </button>
                  <button
                    onClick={() => addToCart(featuredProduct)}
                    className="py-3 px-4 rounded-xl bg-[#0052FF] hover:bg-[#0043D6] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-[#0052FF]/20"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Agregar</span>
                  </button>
                </div>
              </div>
            )}

            {/* Secondary Floating Mini Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -bottom-6 -left-6 z-20 glass-panel p-4 rounded-2xl shadow-xl border border-white max-w-[220px] items-center gap-3 bg-white/90"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0052FF] text-white flex items-center justify-center font-bold text-lg shrink-0">
                10%
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-900">10% OFF EXTRA</p>
                <p className="text-[11px] text-slate-500 leading-tight">En Transferencia o Efectivo</p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
