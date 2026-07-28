import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, MessageCircle, ShieldCheck, Truck, CheckCircle2, Zap } from 'lucide-react';
import type { Product } from '../../types';
import { formatCurrency, buildProductWhatsAppUrl } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { Badge } from '../ui/Badge';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const { addToCart, setIsCartOpen } = useCart();
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
    setIsCartOpen(true);
  };

  const handleWhatsAppBuy = () => {
    const url = buildProductWhatsAppUrl(product.name, 'Efectivo / Transferencia');
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl glass-panel rounded-3xl p-6 sm:p-8 bg-white/95 shadow-2xl border-white/90 z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {/* Gallery Left */}
            <div className="flex flex-col gap-4">
              <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-square border border-slate-200/80 shadow-inner">
                <img
                  src={product.images[selectedImg] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
                {product.tag && (
                  <div className="absolute top-3 left-3">
                    <Badge variant="blue">{product.tag}</Badge>
                  </div>
                )}
              </div>

              {/* Thumbnail strip */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImg(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImg === idx ? 'border-[#0052FF] ring-2 ring-[#0052FF]/20 scale-105' : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Meta Right */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-2">
                  <span className="uppercase tracking-wider text-[#0052FF]">{product.category}</span>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span className="font-bold text-slate-900">{product.rating}</span>
                    <span>({product.reviewsCount} opiniones)</span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug mb-3">
                  {product.name}
                </h2>

                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Price Display */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 mb-6">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-[#0052FF]">
                      {formatCurrency(product.price)}
                    </span>
                    {product.listPrice > product.price && (
                      <span className="text-sm text-slate-400 line-through font-medium">
                        {formatCurrency(product.listPrice)}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                    <Zap className="w-4 h-4" />
                    <span>Precio promocional efectivo/transferencia: {formatCurrency(product.price * 0.9)} (-10% OFF)</span>
                  </div>
                </div>

                {/* Technical Specifications */}
                {product.specs && product.specs.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">
                      Especificaciones Técnicas
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {product.specs.map((spec, i) => (
                        <div key={i} className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
                          <span className="text-slate-500 font-medium block">{spec.label}</span>
                          <span className="text-slate-900 font-bold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Trust Seals */}
                <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600 mb-6">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#0052FF]" />
                    <span>Garantía Oficial 12 Meses</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-emerald-500" />
                    <span>Despacho Inmediato 24h</span>
                  </div>
                </div>
              </div>

              {/* Quantity & CTA Buttons */}
              <div className="space-y-3 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-slate-700">Cantidad:</span>
                  <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
                    >
                      -
                    </button>
                    <span className="px-4 py-1.5 font-bold text-slate-900 text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    ({product.stock} unidades disponibles)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={handleAddToCart}
                    className="w-full py-3.5 rounded-2xl bg-[#0052FF] hover:bg-[#0043D6] text-white font-bold text-sm shadow-lg shadow-[#0052FF]/20 flex items-center justify-center gap-2 transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" /> Agregar al Carrito
                  </button>

                  <button
                    onClick={handleWhatsAppBuy}
                    className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" /> Comprar por WhatsApp
                  </button>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
