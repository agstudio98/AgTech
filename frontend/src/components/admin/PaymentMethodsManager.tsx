import React, { useState } from 'react';
import { CreditCard, Save, Percent, Check, AlertCircle } from 'lucide-react';
import { useProductContext } from '../../context/ProductContext';
import { formatCurrency } from '../../utils/formatters';

export const PaymentMethodsManager: React.FC = () => {
  const { paymentMethods, updatePaymentMethod } = useProductContext();

  const [testAmount, setTestAmount] = useState<number>(50000);

  return (
    <div className="space-y-6 text-left">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">
          Configuración de Medios de Pago y Pasarelas
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Ajusta los porcentajes de descuento por transferencia/efectivo o recargos/comisiones por pasarela.
        </p>
      </div>

      {/* Simulator Box */}
      <div className="glass-panel p-5 rounded-3xl bg-slate-900 text-white border-slate-800 space-y-3">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#00D2FF]">
          Simulador de Impacto en Venta ($ ARS)
        </h4>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-300">Probar venta de:</span>
          <input
            type="number"
            value={testAmount}
            onChange={(e) => setTestAmount(Number(e.target.value))}
            className="p-2 px-3 rounded-xl bg-slate-800 border border-slate-700 text-xs font-extrabold text-white w-40"
          />
        </div>
      </div>

      {/* Payment methods list cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {paymentMethods.map((pm) => {
          let adjustment = 0;
          if (pm.discountPercentage > 0) {
            adjustment = -(testAmount * (pm.discountPercentage / 100));
          } else if (pm.feePercentage > 0) {
            adjustment = testAmount * (pm.feePercentage / 100);
          }
          const finalAmount = testAmount + adjustment;

          return (
            <div
              key={pm.id}
              className="glass-panel p-6 rounded-3xl bg-white/80 border-white/90 shadow-xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
                  <CreditCard className="w-5 h-5 text-[#0052FF]" />
                  <span>{pm.name}</span>
                </div>
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pm.isActive}
                    onChange={(e) =>
                      updatePaymentMethod(pm.id, { isActive: e.target.checked })
                    }
                    className="accent-[#0052FF]"
                  />
                  <span>{pm.isActive ? 'Activo' : 'Inactivo'}</span>
                </label>
              </div>

              {/* Editable Fields */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-500 font-semibold mb-1">
                    % Descuento Cliente
                  </label>
                  <input
                    type="number"
                    value={pm.discountPercentage}
                    onChange={(e) =>
                      updatePaymentMethod(pm.id, {
                        discountPercentage: Number(e.target.value)
                      })
                    }
                    className="w-full p-2.5 rounded-xl glass-input font-bold text-slate-900 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 font-semibold mb-1">
                    % Comisión Pasarela
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={pm.feePercentage}
                    onChange={(e) =>
                      updatePaymentMethod(pm.id, {
                        feePercentage: Number(e.target.value)
                      })
                    }
                    className="w-full p-2.5 rounded-xl glass-input font-bold text-slate-900 bg-white"
                  />
                </div>
              </div>

              {/* Simulation Result */}
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between text-slate-600 font-semibold">
                  <span>Ajuste aplicado:</span>
                  <span className={adjustment <= 0 ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                    {formatCurrency(adjustment)}
                  </span>
                </div>
                <div className="flex justify-between font-extrabold text-slate-900 pt-1 border-t border-slate-200">
                  <span>Cobro Neto al Cliente:</span>
                  <span className="text-[#0052FF]">{formatCurrency(finalAmount)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
