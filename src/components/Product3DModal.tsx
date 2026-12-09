import React, { useState } from 'react';
import { Product, ProductFinish } from '../types';
import { ThreeViewer } from '../three/ThreeViewer';
import {
  X,
  ShoppingCart,
  CheckCircle,
  Truck,
  ShieldCheck,
  Cpu,
  Share2,
  MessageCircle,
  Sparkles,
  Maximize2
} from 'lucide-react';

interface Product3DModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, finish: ProductFinish, quantity: number) => void;
  initialMode?: '3d' | 'ar';
}

export const Product3DModal: React.FC<Product3DModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  initialMode = '3d'
}) => {
  if (!isOpen || !product) return null;

  const [selectedFinish, setSelectedFinish] = useState<ProductFinish>(
    product.finishes.find((f) => f.id === product.defaultFinishId) || product.finishes[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedFinish, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const shareProductWhatsapp = () => {
    const text = encodeURIComponent(
      `Hola IDL Mobiliario, estoy interesado en el producto: ${product.name} (SKU: ${product.sku}) con acabado en ${selectedFinish.name}. ¿Me pueden brindar asesoría técnica o visita a mi local?`
    );
    window.open(`https://wa.me/573174039930?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="relative w-full max-w-7xl h-[94vh] bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
        {/* Close Button Top Right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 rounded-full bg-slate-950/70 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: 3D Studio & AR Canvas */}
        <div className="relative flex-1 h-[55%] lg:h-full bg-slate-950">
          <ThreeViewer
            product={product}
            selectedFinish={selectedFinish}
            onFinishChange={setSelectedFinish}
            onAddToCart={handleAdd}
            initialMode={initialMode}
            className="w-full h-full"
          />
        </div>

        {/* Right Side: Specifications, Pricing, Details & Add To Cart */}
        <div className="w-full lg:w-[440px] h-[45%] lg:h-full overflow-y-auto bg-slate-900/95 border-t lg:border-t-0 lg:border-l border-slate-800 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            {/* Category & Sku */}
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-cyan-950/70 text-cyan-400 border border-cyan-800">
                {product.categoryName}
              </span>
              <span className="text-xs font-mono text-slate-400">SKU: {product.sku}</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="text-xs text-slate-400 mt-1">{product.tagline}</p>

            {/* Price section */}
            <div className="mt-4 p-3.5 bg-slate-950/60 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                  Precio de Fabricación
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-white">
                    ${product.priceCop.toLocaleString('es-CO')}
                  </span>
                  <span className="text-xs font-medium text-emerald-400">COP (IVA incluido)</span>
                </div>
              </div>
              {product.originalPriceCop && (
                <div className="text-right">
                  <span className="text-xs text-slate-500 line-through">
                    ${product.originalPriceCop.toLocaleString('es-CO')}
                  </span>
                  <span className="block text-[11px] font-bold text-cyan-400">Descuento Catálogo</span>
                </div>
              )}
            </div>

            {/* Material Finish selector */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-300">Acabado Seleccionado:</span>
                <span className="text-xs text-cyan-400 font-medium">{selectedFinish.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {product.finishes.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFinish(f)}
                    className={`flex items-center gap-2 p-2 rounded-xl text-left border transition ${
                      selectedFinish.id === f.id
                        ? 'border-cyan-400 bg-cyan-950/30'
                        : 'border-slate-800 bg-slate-950/40 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-600 shrink-0"
                      style={{ backgroundColor: f.colorHex }}
                    />
                    <span className="text-xs text-white truncate">{f.name}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5">{selectedFinish.description}</p>
            </div>

            {/* Technical Specifications */}
            <div className="mt-4">
              <span className="text-xs font-semibold text-slate-300 mb-2 block">
                Ficha Técnica & Dimensiones
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {product.specs.map((s, idx) => (
                  <div key={idx} className="p-2 rounded-xl bg-slate-950/40 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">{s.label}</span>
                    <span className="text-white font-medium text-xs">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features checkmarks */}
            <div className="mt-4 space-y-1.5">
              {product.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Guarantee and Shipping badges */}
            <div className="mt-5 grid grid-cols-2 gap-2 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>5 Años Garantía Estructural</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-cyan-400" />
                <span>Envíos & Instalación Nacional</span>
              </div>
            </div>
          </div>

          {/* Bottom Actions: Quantity, Cart & WhatsApp */}
          <div className="mt-6 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center border border-slate-700 bg-slate-950 rounded-xl px-2 py-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-white font-bold"
                >
                  -
                </button>
                <span className="w-8 text-center text-xs font-mono font-bold text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-white font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-xl transition"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{addedNotice ? '¡Agregado al Carrito!' : 'Agregar a la Cotización / Compra'}</span>
              </button>
            </div>

            <button
              onClick={shareProductWhatsapp}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-700/60 text-emerald-300 text-xs font-medium transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Consultar con un Ingeniero por WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
