import React, { useState } from 'react';
import { Plus, Search, Edit3, Trash2, Calculator, Package, AlertCircle } from 'lucide-react';
import { useProductContext } from '../../context/ProductContext';
import type { Product } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { MarginCalculatorModal } from './MarginCalculatorModal';

export const ProductManagement: React.FC = () => {
  const { products, deleteProduct } = useProductContext();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter((p) => {
    const prodName = p.name || (p as any).title || '';
    const prodCategory = p.category || '';
    return (
      prodName.toLowerCase().includes(search.toLowerCase()) ||
      prodCategory.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleEdit = (p: Product) => {
    setEditingProduct(p);
    setIsModalOpen(true);
  };

  const handleCreateNew = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`¿Estás seguro de eliminar el producto "${name}"?`)) {
      deleteProduct(id);
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Catálogo de Productos e Inventario
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Gestión completa de stock, costos de origen, precio venta y márgenes netos.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="px-5 py-3 rounded-2xl bg-[#0052FF] hover:bg-[#0043D6] text-white font-bold text-xs shadow-lg shadow-[#0052FF]/20 flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Nuevo Producto + Calculadora
        </button>
      </div>

      {/* Filter / Search bar */}
      <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 bg-white/80 border-white/90">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar por nombre o categoría..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
        />
      </div>

      {/* Table Glass Card */}
      <div className="glass-panel rounded-3xl overflow-hidden bg-white/80 border-white/90 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 text-slate-600 font-extrabold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Producto</th>
                <th className="p-4">Categoría</th>
                <th className="p-4 text-center">Stock</th>
                <th className="p-4">Costo Origen Total</th>
                <th className="p-4">Precio Venta</th>
                <th className="p-4">Margen Neto ($)</th>
                <th className="p-4 text-center">ROI %</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 font-medium text-slate-800">
              {filteredProducts.map((prod) => {
                const totalCost = prod.costPrice + prod.shippingCost;
                const profit = prod.price - totalCost;
                const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0;

                return (
                  <tr key={prod.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Item info */}
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                      <div>
                        <div className="font-bold text-slate-900 line-clamp-1">{prod.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">ID: {prod.id}</div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold text-[11px]">
                        {prod.category}
                      </span>
                    </td>

                    {/* Stock badge */}
                    <td className="p-4 text-center">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                          prod.stock > 10
                            ? 'bg-emerald-100 text-emerald-800'
                            : prod.stock > 0
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {prod.stock} u.
                      </span>
                    </td>

                    <td className="p-4 font-mono">{formatCurrency(totalCost)}</td>
                    <td className="p-4 font-bold text-[#0052FF] font-mono">{formatCurrency(prod.price)}</td>
                    <td className="p-4 font-bold text-emerald-600 font-mono">{formatCurrency(profit)}</td>

                    <td className="p-4 text-center font-bold text-amber-600 font-mono">
                      {roi.toFixed(1)}%
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(prod)}
                          title="Editar & Calcular Margen"
                          className="p-2 rounded-xl bg-slate-100 hover:bg-[#0052FF] hover:text-white text-slate-600 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(prod.id, prod.name)}
                          title="Eliminar Producto"
                          className="p-2 rounded-xl bg-slate-100 hover:bg-red-500 hover:text-white text-slate-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Calculator & Edit Modal */}
      <MarginCalculatorModal
        isOpen={isModalOpen}
        productToEdit={editingProduct}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
      />
    </div>
  );
};
