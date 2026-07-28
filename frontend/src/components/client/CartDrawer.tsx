import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Tag, Truck, CreditCard, Banknote } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useProductContext } from '../../context/ProductContext';
import { formatCurrency } from '../../utils/formatters';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onProceedToCheckout }) => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartSubtotal
  } = useCart();

  const { paymentMethods } = useProductContext();

  const [selectedPaymentId, setSelectedPaymentId] = useState<string>(
    paymentMethods[0]?.id || 'pm-transfer'
  );
  const [selectedShipping, setSelectedShipping] = useState<
    'Express Moto (CABA/GBA)' | 'Envío Andreani/Correo Nacional' | 'Retiro en Showroom Directo'
  >('Express Moto (CABA/GBA)');

  if (!isCartOpen) return null;

  const currentPayment = paymentMethods.find((p) => p.id === selectedPaymentId) || paymentMethods[0];
  
  // Calculate discount or fee
  let paymentAdjustment = 0;
  if (currentPayment.discountPercentage > 0) {
    paymentAdjustment = -(cartSubtotal * (currentPayment.discountPercentage / 100));
  } else if (currentPayment.feePercentage > 0) {
    paymentAdjustment = cartSubtotal * (currentPayment.feePercentage / 100);
  }

  // Calculate shipping cost
  let shippingCost = 0;
  if (selectedShipping === 'Express Moto (CABA/GBA)') shippingCost = 3500;
  if (selectedShipping === 'Envío Andreani/Correo Nacional') shippingCost = 4500;
  if (selectedShipping === 'Retiro en Showroom Directo') shippingCost = 0;

  const total = Math.max(0, cartSubtotal + paymentAdjustment + shippingCost);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
        />

        {/* Drawer Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-lg bg-white/95 glass-panel h-full shadow-2xl z-10 flex flex-col justify-between border-l border-white/80"
        >
          {/* Drawer Header */}
          <div className="p-5 border-b border-slate-200/80 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-900 font-extrabold text-lg">
              <ShoppingBag className="w-5 h-5 text-[#0052FF]" />
              <span>Tu Carrito de Compras</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#0052FF]/10 text-[#0052FF] font-bold">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {cart.length > 0 ? (
              <>
                {/* Items List */}
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-3 rounded-2xl glass-card border border-slate-200/80 flex items-center gap-3 bg-white/80"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xl object-cover border border-slate-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0 text-left">
                        <h4 className="font-bold text-slate-900 text-xs line-clamp-1">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-[#0052FF] font-extrabold mt-0.5">
                          {formatCurrency(item.product.price)}
                        </p>

                        {/* Quantity picker */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-0.5 text-xs font-bold text-slate-600 hover:bg-slate-200"
                            >
                              -
                            </button>
                            <span className="px-3 py-0.5 text-xs font-bold text-slate-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs font-bold text-slate-600 hover:bg-slate-200"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-xs text-slate-400 font-medium">
                            Total: {formatCurrency(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Payment Method Selector */}
                <div className="space-y-2 text-left pt-2">
                  <label className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-[#0052FF]" /> Medio de Pago Deseado
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {paymentMethods.map((pm) => (
                      <button
                        key={pm.id}
                        onClick={() => setSelectedPaymentId(pm.id)}
                        className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                          selectedPaymentId === pm.id
                            ? 'border-[#0052FF] bg-[#0052FF]/5 ring-1 ring-[#0052FF] text-slate-900'
                            : 'border-slate-200 bg-white/60 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{pm.name}</span>
                        </div>
                        {pm.discountPercentage > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[10px]">
                            -{pm.discountPercentage}% OFF
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shipping Method Selector */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#0052FF]" /> Método de Entrega
                  </label>
                  <select
                    value={selectedShipping}
                    onChange={(e) => setSelectedShipping(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl glass-input text-xs font-bold text-slate-800 bg-white"
                  >
                    <option value="Express Moto (CABA/GBA)">Express Moto (CABA / GBA) - $3.500</option>
                    <option value="Envío Andreani/Correo Nacional">Envío Nacional Andreani - $4.500</option>
                    <option value="Retiro en Showroom Directo">Retiro en Showroom (Gratis)</option>
                  </select>
                </div>
              </>
            ) : (
              <div className="text-center py-16 text-slate-500">
                <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-800">Tu carrito está vacío</h3>
                <p className="text-xs text-slate-500 mt-1 mb-6">Agrega productos del catálogo para comenzar tu pedido.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#0052FF] text-white font-bold text-xs"
                >
                  Explorar Catálogo
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer Summary */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-200/80 bg-white/90 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-600 font-semibold">
                <div className="flex justify-between">
                  <span>Subtotal productos:</span>
                  <span>{formatCurrency(cartSubtotal)}</span>
                </div>
                {paymentAdjustment !== 0 && (
                  <div className={`flex justify-between ${paymentAdjustment < 0 ? 'text-emerald-600 font-bold' : 'text-amber-600'}`}>
                    <span>Ajuste por medio de pago ({currentPayment.name}):</span>
                    <span>{formatCurrency(paymentAdjustment)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Costo de envío:</span>
                  <span>{shippingCost === 0 ? '¡GRATIS!' : formatCurrency(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                  <span>TOTAL FINAL:</span>
                  <span className="text-[#0052FF]">{formatCurrency(total)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  onProceedToCheckout();
                }}
                className="w-full py-4 rounded-2xl bg-[#0052FF] hover:bg-[#0043D6] text-white font-bold text-sm shadow-xl shadow-[#0052FF]/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                <span>Finalizar Pedido</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
