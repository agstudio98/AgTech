import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, DollarSign, Percent, Sparkles, Check, PackagePlus, Upload, Image as ImageIcon } from 'lucide-react';
import type { Product } from '../../types';
import { useProductContext } from '../../context/ProductContext';
import { formatCurrency } from '../../utils/formatters';

interface MarginCalculatorModalProps {
  isOpen: boolean;
  productToEdit?: Product | null;
  onClose: () => void;
}

export const MarginCalculatorModal: React.FC<MarginCalculatorModalProps> = ({
  isOpen,
  productToEdit,
  onClose
}) => {
  if (!isOpen) return null;

  const { addProduct, updateProduct } = useProductContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(productToEdit?.name || '');
  const [description, setDescription] = useState(productToEdit?.description || '');
  const [category, setCategory] = useState<Product['category']>(productToEdit?.category || 'Auriculares');
  const [imageUrl, setImageUrl] = useState(productToEdit?.images[0] || '');
  const [stock, setStock] = useState<number>(productToEdit?.stock || 20);
  const [tag, setTag] = useState<Product['tag']>(productToEdit?.tag || undefined);
  const [isFullShipping, setIsFullShipping] = useState<boolean>(productToEdit?.isFullShipping ?? true);

  // Calculator inputs
  const [costPrice, setCostPrice] = useState<number>(productToEdit?.costPrice || 7299);
  const [shippingCost, setShippingCost] = useState<number>(productToEdit?.shippingCost || 7000);
  const [marginMode, setMarginMode] = useState<'percent' | 'amount'>('amount');
  const [targetValue, setTargetValue] = useState<number>(6000); // 6000 net margin or 40% margin
  const [roundMutiples, setRoundMultiples] = useState<boolean>(true);

  // Auto-calculated fields
  const [computedPrice, setComputedPrice] = useState<number>(20300);
  const [computedListPrice, setComputedListPrice] = useState<number>(28000);
  const [computedProfit, setComputedProfit] = useState<number>(6000);
  const [computedRoi, setComputedRoi] = useState<number>(42);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Calculation effect
  useEffect(() => {
    const totalCostOrigin = Number(costPrice || 0) + Number(shippingCost || 0);

    let rawPrice = 0;
    let netProfit = 0;

    if (marginMode === 'amount') {
      netProfit = Number(targetValue || 0);
      rawPrice = totalCostOrigin + netProfit;
    } else {
      const marginPercent = Number(targetValue || 0);
      netProfit = totalCostOrigin * (marginPercent / 100);
      rawPrice = totalCostOrigin + netProfit;
    }

    let finalPrice = Math.max(0, Math.round(rawPrice));
    if (roundMutiples && finalPrice > 0) {
      finalPrice = Math.ceil(finalPrice / 100) * 100;
      netProfit = finalPrice - totalCostOrigin;
    }

    const roi = totalCostOrigin > 0 ? (netProfit / totalCostOrigin) * 100 : 0;
    const listPrice = Math.round(finalPrice * 1.35);

    setComputedPrice(finalPrice);
    setComputedListPrice(listPrice);
    setComputedProfit(netProfit);
    setComputedRoi(roi);
  }, [costPrice, shippingCost, marginMode, targetValue, roundMutiples]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      alert('Ingresa el nombre del producto.');
      return;
    }

    const defaultImg =
      imageUrl ||
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80';

    const payload = {
      name,
      description: description || 'Producto de alta fidelidad con tecnología AG Tech.',
      category,
      images: [defaultImg],
      stock: Number(stock),
      price: computedPrice,
      listPrice: computedListPrice,
      costPrice: Number(costPrice),
      shippingCost: Number(shippingCost),
      tag: tag || undefined,
      isFullShipping,
      rating: productToEdit?.rating || 4.9,
      reviewsCount: productToEdit?.reviewsCount || 10,
      specs: productToEdit?.specs || [
        { label: 'Garantía', value: '12 Meses Oficial' },
        { label: 'Envío', value: 'Despacho Full 24hs' }
      ]
    };

    if (productToEdit) {
      updateProduct(productToEdit.id, payload);
    } else {
      addProduct(payload);
    }

    onClose();
  };

  const totalCostOrigin = Number(costPrice || 0) + Number(shippingCost || 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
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

          {/* Modal Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#0052FF] text-white flex items-center justify-center shadow-lg shadow-[#0052FF]/30">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {productToEdit ? 'Editar Producto y Márgenes' : 'Nuevo Producto + Calculadora de Margen'}
              </h2>
              <p className="text-xs text-slate-500">
                Ajusta costos de origen y calcula tu ganancia neta y ROI en tiempo real.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* General Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nombre del Producto *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Auriculares AG Sound A7 Fan Pro"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-xl glass-input text-xs font-semibold text-slate-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Categoría
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full p-3 rounded-xl glass-input text-xs font-bold text-slate-800 bg-white"
                >
                  <option value="Auriculares">Auriculares</option>
                  <option value="Smartwatches">Smartwatches</option>
                  <option value="Audio Hi-Fi">Audio Hi-Fi</option>
                  <option value="Carga & Cables">Carga & Cables</option>
                  <option value="Accesorios">Accesorios</option>
                  <option value="Gamer">Gamer</option>
                </select>
              </div>
            </div>

            {/* Image selection and options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Imagen del Producto (URL o Examinar archivo local)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="https://... o examina una imagen local"
                    value={imageUrl.startsWith('data:') ? 'Imagen local seleccionada' : imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full p-3 rounded-xl glass-input text-xs font-semibold text-slate-900 bg-white"
                  />
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Examinar</span>
                  </button>
                </div>
                {imageUrl && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={imageUrl} alt="Vista previa" className="w-10 h-10 rounded-lg object-cover border border-slate-200" />
                    <span className="text-[11px] text-slate-500 font-medium">Vista previa de imagen seleccionada</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Stock Disponible
                </label>
                <input
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="w-full p-3 rounded-xl glass-input text-xs font-bold text-slate-900 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Badge Promocional
                </label>
                <select
                  value={tag || ''}
                  onChange={(e) => setTag((e.target.value as any) || undefined)}
                  className="w-full p-3 rounded-xl glass-input text-xs font-bold text-slate-800 bg-white"
                >
                  <option value="">Sin Badge</option>
                  <option value="MÁS VENDIDO">MÁS VENDIDO</option>
                  <option value="OFERTA 24H">OFERTA 24H</option>
                  <option value="NUEVO">NUEVO</option>
                  <option value="RECOMENDADO">RECOMENDADO</option>
                </select>
              </div>

              <div className="flex items-center pt-5">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFullShipping}
                    onChange={(e) => setIsFullShipping(e.target.checked)}
                    className="w-4 h-4 accent-[#0052FF]"
                  />
                  <span>Envío Full Inmediato (24hs)</span>
                </label>
              </div>
            </div>

            {/* MARGIN CALCULATOR ENGINE SECTION */}
            <div className="p-5 rounded-3xl bg-slate-900 text-white space-y-4 border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#00D2FF] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Calculadora de Margen y ROI Automática
                </span>
                <label className="flex items-center gap-2 text-xs text-slate-300 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={roundMutiples}
                    onChange={(e) => setRoundMultiples(e.target.checked)}
                    className="accent-[#0052FF]"
                  />
                  <span>Redondear a múltiplos ($100)</span>
                </label>
              </div>

              {/* Calculator Inputs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                {/* Cost 1 */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    1. Costo del Producto ($)
                  </label>
                  <input
                    type="number"
                    value={costPrice}
                    onChange={(e) => setCostPrice(Number(e.target.value))}
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-white focus:border-[#0052FF]"
                  />
                </div>

                {/* Cost 2 */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    2. Flete / Logística Origen ($)
                  </label>
                  <input
                    type="number"
                    value={shippingCost}
                    onChange={(e) => setShippingCost(Number(e.target.value))}
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-white focus:border-[#0052FF]"
                  />
                </div>

                {/* Calculated Total Origin Cost */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">
                    Costo Total de Origen
                  </label>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-extrabold text-slate-200">
                    {formatCurrency(totalCostOrigin)}
                  </div>
                </div>
              </div>

              {/* Margin Mode Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    3. Modo de Margen Deseado
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMarginMode('amount');
                        setTargetValue(6000);
                      }}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all ${
                        marginMode === 'amount'
                          ? 'bg-[#0052FF] text-white shadow-md'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      $ Margen Fijo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMarginMode('percent');
                        setTargetValue(40);
                      }}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all ${
                        marginMode === 'percent'
                          ? 'bg-[#0052FF] text-white shadow-md'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      % Ganancia
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Valor de Margen ({marginMode === 'amount' ? '$ ARS' : '% Percent'})
                  </label>
                  <input
                    type="number"
                    value={targetValue}
                    onChange={(e) => setTargetValue(Number(e.target.value))}
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs font-extrabold text-white focus:border-[#0052FF]"
                  />
                </div>
              </div>

              {/* REAL-TIME CALCULATED DISPLAY BOX */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Precio Final de Venta
                  </span>
                  <span className="text-2xl font-extrabold text-[#00D2FF]">
                    {formatCurrency(computedPrice)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Ganancia Neta por Unidad
                  </span>
                  <span className="text-2xl font-extrabold text-emerald-400">
                    {formatCurrency(computedProfit)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    ROI Promedio (%)
                  </span>
                  <span className="text-2xl font-extrabold text-amber-400">
                    {computedRoi.toFixed(1)}%
                  </span>
                </div>
              </div>

            </div>

            {/* Save Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 text-xs font-bold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#0052FF] hover:bg-[#0043D6] text-white text-xs font-bold shadow-lg shadow-[#0052FF]/25 flex items-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{productToEdit ? 'Guardar Cambios' : 'Crear Producto'}</span>
              </button>
            </div>

          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

