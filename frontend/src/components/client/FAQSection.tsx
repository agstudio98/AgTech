import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: '¿Los productos tienen garantía oficial de AG Tech?',
    answer: 'Sí. Todos nuestros productos cuentan con 30 días de prueba con cambio directo inmediato por falla de fábrica y 12 meses de garantía oficial respaldada por nuestro equipo técnico directo.'
  },
  {
    question: '¿Cómo funciona el descuento del 10% por Transferencia o Efectivo?',
    answer: 'El descuento se aplica de manera automática al seleccionar Transferencia Bancaria o Efectivo en el checkout. Al finalizar el pedido verás el desglose con el monto exacto bonificado.'
  },
  {
    question: '¿Cuánto tarda en llegar mi pedido?',
    answer: 'Para CABA y GBA, las entregas por moto mensajería se realizan en el mismo día (comprando antes de las 14:00hs) o al día hábil siguiente. Para el resto del país, los envíos por Andreani tardan entre 48hs y 72hs hábiles con código de seguimiento en tiempo real.'
  },
  {
    question: '¿Puedo retirar mi pedido en persona?',
    answer: '¡Por supuesto! Puedes seleccionar la opción "Retiro en Showroom" en el checkout. Te notificaremos por WhatsApp apenas tu paquete esté preparado para que pases a retirar y probar el producto si lo deseas.'
  },
  {
    question: '¿Qué hago si tengo una duda antes de comprar?',
    answer: 'Haz clic en cualquier botón de WhatsApp en la web. Te atenderá un representante humano de nuestro equipo técnico directo para resolver todas tus consultas de compatibilidad o especificaciones.'
  }
];

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 md:scroll-mt-28 py-16 md:py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="px-3.5 py-1.5 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-extrabold tracking-wider uppercase mb-3 inline-block">
            Despeja tus dudas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Preguntas Frecuentes
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Todo lo que necesitas saber antes de realizar tu compra en AG Tech.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl overflow-hidden border-white/90 transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-bold text-slate-900 text-base flex items-center justify-between gap-4 hover:text-[#0052FF] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#0052FF] shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#0052FF]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Extra Support Box */}
        <div className="mt-10 p-6 rounded-2xl glass-panel text-center flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/90">
          <div className="text-left">
            <h4 className="font-bold text-slate-900 text-base">¿Tienes otra consulta específica?</h4>
            <p className="text-xs text-slate-500">Estamos listos para asesorarte de manera personalizada por WhatsApp.</p>
          </div>
          <button
            onClick={() => window.open('https://wa.me/5493516137059', '_blank')}
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-emerald-500/20 shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" /> Hablar con Asesor Humano
          </button>
        </div>

      </div>
    </section>
  );
};
