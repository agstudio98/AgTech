import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useCart();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 max-w-md"
        >
          <div className="glass-panel px-5 py-3.5 rounded-2xl shadow-2xl border border-[#0052FF]/30 flex items-center gap-3 bg-white/90">
            <div className="w-9 h-9 rounded-xl bg-[#0052FF]/10 text-[#0052FF] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-slate-800 flex-1">{toastMessage}</p>
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
