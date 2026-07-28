import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Package, Sparkles } from 'lucide-react';
import { useProductContext } from '../../context/ProductContext';
import type { Product } from '../../types';
import { ProductCard } from './ProductCard';
import { ProductDetailModal } from './ProductDetailModal';

interface CatalogProps {
  selectedProductForModal?: Product | null;
  onCloseProductModal?: () => void;
  onSelectProduct?: (product: Product | null) => void;
}

export const Catalog: React.FC<CatalogProps> = ({
  selectedProductForModal: externalSelectedProduct,
  onCloseProductModal,
  onSelectProduct
}) => {
  const { products } = useProductContext();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [localProductForModal, setLocalProductForModal] = useState<Product | null>(null);

  const activeModalProduct = externalSelectedProduct !== undefined ? externalSelectedProduct : localProductForModal;

  const handleSelectProduct = (product: Product | null) => {
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      setLocalProductForModal(product);
    }
  };

  const handleCloseModal = () => {
    if (onCloseProductModal) {
      onCloseProductModal();
    }
    if (onSelectProduct) {
      onSelectProduct(null);
    }
    setLocalProductForModal(null);
  };

  const categories = ['Todos', 'Auriculares', 'Smartwatches', 'Audio Hi-Fi', 'Carga & Cables', 'Accesorios', 'Gamer'];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
        const matchesSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // featured default
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <section id="catalog" className="scroll-mt-24 md:scroll-mt-28 py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="px-3.5 py-1.5 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-extrabold tracking-wider uppercase mb-3 inline-block">
            Catálogo de Tecnología Directa
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Productos Selección Premium <span className="text-[#0052FF]">AG Tech</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Equipos probados y certificados con envío full inmediato y respaldo técnico directo.
          </p>
        </div>

        {/* Filter Controls Bar (Glassmorphic) */}
        <div className="glass-panel p-4 rounded-2xl mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-white/90">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar producto, auricular, smartwatch..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2.5 rounded-xl glass-input text-xs font-semibold text-slate-700 bg-white/80 cursor-pointer"
            >
              <option value="featured">Destacados AG Tech</option>
              <option value="price-asc">Menor Precio primero</option>
              <option value="price-desc">Mayor Precio primero</option>
              <option value="rating">Mejores Valorados</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar scroll-smooth">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#0052FF] text-white shadow-lg shadow-[#0052FF]/25 scale-105'
                  : 'glass-panel text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onQuickView={(p) => handleSelectProduct(p)}
              />
            ))}
          </div>
        ) : (
          <div className="glass-panel p-12 rounded-3xl text-center max-w-md mx-auto my-12">
            <Package className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">No se encontraron productos</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Intenta cambiar los filtros o la búsqueda ingresada.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#0052FF] text-white text-xs font-bold"
            >
              Limpiar Filtros
            </button>
          </div>
        )}
      </div>

      {/* Quick View Product Modal */}
      <ProductDetailModal
        product={activeModalProduct}
        onClose={handleCloseModal}
      />
    </section>
  );
};
