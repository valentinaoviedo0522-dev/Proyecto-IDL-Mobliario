import React, { useState } from 'react';
import { Product, ProductFinish, SectorCategory } from '../types';
import {
  Search,
  Filter,
  Eye,
  Camera,
  ShoppingCart,
  Layers,
  Sparkles,
  ArrowUpDown,
  Check
} from 'lucide-react';

interface CatalogSectionProps {
  products: Product[];
  selectedSector: SectorCategory;
  onSelectSector: (sector: SectorCategory) => void;
  onOpenProduct3D: (product: Product, initialMode?: '3d' | 'ar') => void;
  onAddToCart: (product: Product, finish: ProductFinish, quantity: number) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  selectedSector,
  onSelectSector,
  onOpenProduct3D,
  onAddToCart,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [addedNoticeId, setAddedNoticeId] = useState<string | null>(null);

  // Filter products
  const filteredProducts = products.filter((prod) => {
    const matchesSector = selectedSector === 'todos' || prod.sector === selectedSector;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      prod.name.toLowerCase().includes(q) ||
      prod.tagline.toLowerCase().includes(q) ||
      prod.sku.toLowerCase().includes(q) ||
      prod.categoryName.toLowerCase().includes(q) ||
      prod.description.toLowerCase().includes(q);

    return matchesSector && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.priceCop - b.priceCop;
    if (sortBy === 'price-desc') return b.priceCop - a.priceCop;
    return 0;
  });

  const handleQuickAdd = (product: Product) => {
    const defaultFinish = product.finishes.find((f) => f.id === product.defaultFinishId) || product.finishes[0];
    onAddToCart(product, defaultFinish, 1);
    setAddedNoticeId(product.id);
    setTimeout(() => setAddedNoticeId(null), 1800);
  };

  return (
    <section id="catalogo" className="py-16 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                Tienda Virtual & Catálogo Interactivo
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Mobiliario Especializado para tu Negocio
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Selecciona cualquier mueble para abrir el visor 3D en tiempo real, personalizar materiales o proyectarlo con Realidad Aumentada en tu local.
            </p>
          </div>

          {/* Quick Stats Counter */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl">
            <span className="text-cyan-400 font-bold">{sortedProducts.length}</span>
            <span>modelos disponibles para fabricación</span>
          </div>
        </div>

        {/* Filters & Search Controls */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 mb-8 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Sector Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {[
              { id: 'todos', label: 'Todos' },
              { id: 'droguerias', label: 'Droguerías & Farmacias' },
              { id: 'opticas', label: 'Ópticas & Visión' },
              { id: 'minimercados', label: 'Minimercados & Retail' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => onSelectSector(tab.id as SectorCategory)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedSector === tab.id
                    ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Sort */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 md:w-56">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar muebles, SKU o medidas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-900 border border-slate-700/80 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-400"
              >
                <option value="default">Más relevantes</option>
                <option value="price-asc">Precio: Menor a Mayor</option>
                <option value="price-desc">Precio: Mayor a Menor</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {sortedProducts.length === 0 ? (
          <div className="text-center py-20 bg-slate-950/40 rounded-3xl border border-slate-800">
            <p className="text-slate-400 text-sm">No encontramos productos que coincidan con tu búsqueda.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                onSelectSector('todos');
              }}
              className="mt-3 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs rounded-xl"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((prod) => (
              <div
                key={prod.id}
                className="group bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 rounded-3xl p-5 shadow-xl hover:shadow-cyan-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Header Tags */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-950/80 text-cyan-400 border border-cyan-800/80">
                      {prod.categoryName}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">{prod.sku}</span>
                  </div>

                  {/* 3D Visual Box */}
                  <div
                    onClick={() => onOpenProduct3D(prod, '3d')}
                    className="relative h-52 bg-gradient-to-b from-slate-950 to-slate-900 rounded-2xl border border-slate-800/80 flex flex-col items-center justify-center cursor-pointer overflow-hidden group-hover:border-cyan-500/40 transition-all"
                  >
                    {/* Simulated 3D Furniture Icon / Blueprint */}
                    <div className="relative flex flex-col items-center justify-center p-4 text-center">
                      <div className="w-20 h-24 border border-cyan-500/40 bg-slate-800/60 rounded-lg shadow-inner flex flex-col justify-between p-1.5 backdrop-blur-sm group-hover:scale-105 transition-transform duration-300">
                        <div className="w-full h-2 bg-cyan-400/40 rounded-xs"></div>
                        <div className="space-y-1">
                          <div className="w-full h-1 bg-slate-600 rounded"></div>
                          <div className="w-full h-1 bg-slate-600 rounded"></div>
                          <div className="w-full h-1 bg-slate-600 rounded"></div>
                        </div>
                        <div className="w-full h-1.5 bg-slate-700 rounded-xs"></div>
                      </div>
                      <span className="text-[10px] font-mono text-cyan-300 mt-2 font-semibold">
                        Girar 360° & Exploded View
                      </span>
                    </div>

                    {/* Quick AR pill on top right */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProduct3D(prod, 'ar');
                      }}
                      className="absolute top-2.5 right-2.5 px-2 py-1 rounded-lg bg-emerald-950/80 border border-emerald-700/80 text-emerald-300 hover:bg-emerald-900 text-[10px] font-bold flex items-center gap-1 shadow-md"
                    >
                      <Camera className="w-3 h-3" />
                      <span>AR</span>
                    </button>

                    {/* Dimensions Pill Bottom Left */}
                    <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400">
                      {prod.dimensions.widthMm} &times; {prod.dimensions.heightMm} &times; {prod.dimensions.depthMm} mm
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div className="mt-4">
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {prod.tagline}
                    </p>
                  </div>

                  {/* Available Finishes preview */}
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="text-[10px] text-slate-400 uppercase font-mono mr-1">Acabados:</span>
                    {prod.finishes.map((f) => (
                      <span
                        key={f.id}
                        title={f.name}
                        className="w-3 h-3 rounded-full border border-slate-600 shadow-sm"
                        style={{ backgroundColor: f.colorHex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Bottom Card Footer: Price & Actions */}
                <div className="mt-5 pt-3.5 border-t border-slate-800/80">
                  <div className="flex items-baseline justify-between mb-3">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-slate-400 block">
                        Precio Fabricación
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-black text-white">
                          ${prod.priceCop.toLocaleString('es-CO')}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">COP</span>
                      </div>
                    </div>
                    {prod.originalPriceCop && (
                      <span className="text-xs text-slate-500 line-through font-mono">
                        ${prod.originalPriceCop.toLocaleString('es-CO')}
                      </span>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onOpenProduct3D(prod, '3d')}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold transition border border-slate-700"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Ver en 3D</span>
                    </button>

                    <button
                      onClick={() => handleQuickAdd(prod)}
                      className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition shadow-lg ${
                        addedNoticeId === prod.id
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white'
                      }`}
                    >
                      {addedNoticeId === prod.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>¡Agregado!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Comprar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
