import React from 'react';
import { ShoppingBag, MessageCircle, Star, Truck, Zap, Eye } from 'lucide-react';
import type { Product } from '../../types';
import { formatCurrency, buildProductWhatsAppUrl } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { Badge } from '../ui/Badge';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart } = useCart();

  const handleDirectWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = buildProductWhatsAppUrl(product.name, 'Efectivo / Transferencia');
    window.open(url, '_blank');
  };

  const discountPercent = Math.round(((product.listPrice - product.price) / product.listPrice) * 100);

  return (
    <div
      onClick={() => onQuickView(product)}
      className="glass-card rounded-2xl p-4 flex flex-col justify-between cursor-pointer group relative overflow-hidden h-full border border-white/80"
    >
      {/* Top Floating Badges */}
      <div className="flex items-center justify-between gap-2 mb-3 z-10">
        {product.tag ? (
          <Badge variant="blue" icon={<Zap className="w-3 h-3" />}>
            {product.tag}
          </Badge>
        ) : (
          <span />
        )}
        {discountPercent > 0 && (
          <span className="px-2.5 py-1 rounded-full bg-red-500 text-white text-xs font-black shadow-md shadow-red-500/20">
            -{discountPercent}% OFF
          </span>
        )}
      </div>

      {/* Product Image with Zoom Hover Effect */}
      <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-square mb-4 group/img">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover/img:scale-110 transition-transform duration-500"
          loading="lazy"
        />

        {/* Hover Quick View Overlay Button */}
        <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-4 py-2 rounded-xl bg-white/90 hover:bg-white text-slate-900 text-xs font-bold shadow-lg flex items-center gap-1.5 backdrop-blur-md transition-all hover:scale-105"
          >
            <Eye className="w-3.5 h-3.5 text-[#0052FF]" /> Vista Rápida
          </button>
        </div>

        {/* Shipping FULL Badge */}
        {product.isFullShipping && (
          <div className="absolute bottom-2 left-2 z-10 px-2 py-0.5 rounded-md bg-emerald-500/90 text-white text-[10px] font-extrabold tracking-wider uppercase flex items-center gap-1 backdrop-blur-md">
            <Truck className="w-3 h-3" /> FULL 24h
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between text-left">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-medium">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-400">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-slate-900 text-base line-clamp-2 mb-2 group-hover:text-[#0052FF] transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Short specs bullet */}
          {product.specs && product.specs.length > 0 && (
            <p className="text-xs text-slate-500 line-clamp-1 mb-3">
              {product.specs[0].label}: <strong className="text-slate-700">{product.specs[0].value}</strong>
            </p>
          )}
        </div>

        {/* Price Breakdown */}
        <div className="mt-2 pt-3 border-t border-slate-200/60">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-[#0052FF]">
              {formatCurrency(product.price)}
            </span>
            {product.listPrice > product.price && (
              <span className="text-xs text-slate-400 line-through font-medium">
                {formatCurrency(product.listPrice)}
              </span>
            )}
          </div>
          <p className="text-[11px] font-semibold text-emerald-600 mt-0.5">
            10% OFF en Efectivo / Transferencia: {formatCurrency(product.price * 0.9)}
          </p>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, 1);
              }}
              className="px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-[#0052FF] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.97]"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Agregar
            </button>

            <button
              onClick={handleDirectWhatsApp}
              title="Comprar por WhatsApp"
              className="px-3 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all active:scale-[0.97]"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
