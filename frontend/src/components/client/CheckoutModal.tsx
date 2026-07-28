import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, MessageCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useProductContext } from '../../context/ProductContext';
import { formatCurrency, buildWhatsAppUrl, STORE_WHATSAPP_NUMBER } from '../../utils/formatters';
import type { Order } from '../../types';
import confetti from 'canvas-confetti';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const { cart, cartSubtotal, clearCart } = useCart();
  const { paymentMethods, addOrder } = useProductContext();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [selectedPaymentId, setSelectedPaymentId] = useState(paymentMethods[0]?.id || 'pm-transfer');
  const [selectedShipping, setSelectedShipping] = useState<
    'Express Moto (CABA/GBA)' | 'Envío Andreani/Correo Nacional' | 'Retiro en Showroom Directo'
  >('Express Moto (CABA/GBA)');

  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const currentPayment = paymentMethods.find((p) => p.id === selectedPaymentId) || paymentMethods[0];

  // Calculate discount or fee
  let paymentAdjustment = 0;
  if (currentPayment.discountPercentage > 0) {
    paymentAdjustment = -(cartSubtotal * (currentPayment.discountPercentage / 100));
  } else if (currentPayment.feePercentage > 0) {
    paymentAdjustment = cartSubtotal * (currentPayment.feePercentage / 100);
  }

  // Shipping
  let shippingCost = 0;
  if (selectedShipping === 'Express Moto (CABA/GBA)') shippingCost = 3500;
  if (selectedShipping === 'Envío Andreani/Correo Nacional') shippingCost = 4500;
  if (selectedShipping === 'Retiro en Showroom Directo') shippingCost = 0;

  const total = Math.max(0, cartSubtotal + paymentAdjustment + shippingCost);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) {
      alert('Por favor completa Nombre, Teléfono y Dirección.');
      return;
    }

    const orderItems = cart.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      quantity: item.quantity,
      unitPrice: item.product.price,
      image: item.product.images[0]
    }));

    const newOrder = addOrder({
      customerName,
      customerPhone,
      customerAddress,
      items: orderItems,
      subtotal: cartSubtotal,
      paymentMethod: currentPayment.name,
      paymentAdjustment,
      shippingMethod: selectedShipping,
      shippingCost,
      total,
      status: 'Pendiente',
      notes
    });

    setCompletedOrder(newOrder);
    clearCart();

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleOpenWhatsApp = () => {
    if (!completedOrder) return;
    const url = buildWhatsAppUrl(
      STORE_WHATSAPP_NUMBER,
      completedOrder.id,
      completedOrder.customerName,
      completedOrder.items,
      completedOrder.paymentMethod,
      completedOrder.shippingMethod,
      completedOrder.total
    );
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
          className="relative w-full max-w-3xl glass-panel rounded-3xl p-6 sm:p-8 bg-white/95 shadow-2xl border-white/90 z-10 max-h-[90vh] overflow-y-auto text-left"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
          >
            <X className="w-5 h-5" />
          </button>

          {!completedOrder ? (
            <div>
              <div className="mb-6">
                <span className="px-3 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold uppercase tracking-wider">
                  CHECKOUT SEGURO AG TECH
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                  Confirmación y Datos de Envío
                </h2>
              </div>

              <form onSubmit={handleSubmitOrder} className="space-y-6">
                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nombre y Apellido *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Juan Pérez"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full p-3 rounded-xl glass-input text-xs font-semibold text-slate-900 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      WhatsApp / Teléfono *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ej: +5491123456789"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full p-3 rounded-xl glass-input text-xs font-semibold text-slate-900 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Dirección de Entrega / Localidad *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Av. Santa Fe 1234, 3B, Palermo, CABA"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full p-3 rounded-xl glass-input text-xs font-semibold text-slate-900 bg-white"
                  />
                </div>

                {/* Shipping Method Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Método de Entrega Deseado
                  </label>
                  <select
                    value={selectedShipping}
                    onChange={(e) => setSelectedShipping(e.target.value as any)}
                    className="w-full p-3 rounded-xl glass-input text-xs font-bold text-slate-800 bg-white"
                  >
                    <option value="Express Moto (CABA/GBA)">Express Moto (CABA / GBA) - $3.500</option>
                    <option value="Envío Andreani/Correo Nacional">Envío Nacional Andreani - $4.500</option>
                    <option value="Retiro en Showroom Directo">Retiro en Showroom (Gratis)</option>
                  </select>
                </div>

                {/* Payment Method Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Medio de Pago Seleccionado
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {paymentMethods.map((pm) => (
                      <button
                        type="button"
                        key={pm.id}
                        onClick={() => setSelectedPaymentId(pm.id)}
                        className={`p-3 rounded-xl border text-xs text-left font-semibold transition-all ${
                          selectedPaymentId === pm.id
                            ? 'border-[#0052FF] bg-[#0052FF]/5 ring-1 ring-[#0052FF] text-slate-900'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        <div className="font-bold">{pm.name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{pm.badgeText}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Notas o Aclaraciones (Opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Dejar con el encargado de seguridad"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full p-3 rounded-xl glass-input text-xs font-medium text-slate-900 bg-white"
                  />
                </div>

                {/* Summary Box */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 space-y-1.5">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>{formatCurrency(cartSubtotal)}</span>
                  </div>
                  {paymentAdjustment !== 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Descuento/Ajuste medio de pago:</span>
                      <span>{formatCurrency(paymentAdjustment)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Envío:</span>
                    <span>{shippingCost === 0 ? '¡GRATIS!' : formatCurrency(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                    <span>TOTAL A PAGAR:</span>
                    <span className="text-[#0052FF]">{formatCurrency(total)}</span>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#0052FF] hover:bg-[#0043D6] text-white font-bold text-sm shadow-xl shadow-[#0052FF]/25 transition-all"
                >
                  Generar Orden y Confirmar
                </button>
              </form>
            </div>
          ) : (
            /* Order Success View */
            <div className="text-center py-4 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                  ORDEN GENERADA CON ÉXITO
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                  ¡Gracias por tu compra en AG Tech!
                </h2>
                <p className="text-xs text-slate-500 mt-1 font-mono">
                  Número de Orden: <strong className="text-slate-900 font-bold">{completedOrder.id}</strong>
                </p>
              </div>

              {/* Payment Details Box */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-3">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                  Datos para completar el pago ({completedOrder.paymentMethod})
                </h4>
                
                {completedOrder.paymentMethod.includes('Transferencia') && (
                  <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1 font-mono text-slate-800">
                    <p><strong>BANCO:</strong> Mercado Pago / Banco Galicia</p>
                    <p><strong>TITULAR:</strong> AG TECH STORE S.A.</p>
                    <p><strong>CBU:</strong> 0000003100049281749102</p>
                    <p><strong>ALIAS:</strong> AGTECH.OFICIAL.MP</p>
                    <p className="text-emerald-600 font-bold text-[11px] mt-1 font-sans">
                      Recuerda enviar el comprobante por WhatsApp para despachar tu paquete.
                    </p>
                  </div>
                )}

                <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Monto Total a Transferir:</span>
                  <span className="text-[#0052FF]">{formatCurrency(completedOrder.total)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleOpenWhatsApp}
                  className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-5 h-5" /> Enviar Pedido y Comprobante por WhatsApp
                </button>

                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                >
                  Cerrar y Volver a la Tienda
                </button>
              </div>

            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
