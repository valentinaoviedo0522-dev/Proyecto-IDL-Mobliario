import React from 'react';
import {
  Boxes,
  Camera,
  CreditCard,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Eye,
  CheckCircle2,
  Building,
  Rotate3d
} from 'lucide-react';
import { Product } from '../types';

interface HeroProps {
  featuredProduct: Product;
  onOpenProduct3D: (product: Product, initialMode?: '3d' | 'ar') => void;
  onExploreCatalog: () => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredProduct,
  onOpenProduct3D,
  onExploreCatalog,
  onOpenCalculator,
}) => {
  return (
    <div className="relative overflow-hidden bg-slate-950 pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-800">
      {/* Background cyber lighting grids */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-24 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text & Call to Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider font-mono">
                Tecnología 3D & Realidad Aumentada &bull; 15+ Años
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Mobiliario Comercial de{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
                Alta Precisión
              </span>{' '}
              para tu Negocio.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Diseño, fabricación computarizada e instalación especializada para <strong>droguerías, ópticas y minimercados</strong> en toda Colombia. Experimenta nuestra nueva <strong>tienda virtual con pasarela de pagos integrada</strong> y visualiza tus muebles a escala 1:1 con <strong>Realidad Aumentada</strong> antes de fabricarlos.
            </p>

            {/* Main Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={onExploreCatalog}
                className="flex items-center gap-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-cyan-500/20 transition-all hover:scale-[1.02]"
              >
                <Eye className="w-4 h-4" />
                <span>Explorar Tienda & Catálogo 3D</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenProduct3D(featuredProduct, 'ar')}
                className="flex items-center gap-2 py-3 px-5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-bold text-sm shadow-lg transition"
              >
                <Camera className="w-4 h-4 text-emerald-400" />
                <span>Probar en tu Local (AR)</span>
              </button>

              <button
                onClick={onOpenCalculator}
                className="py-3 px-4 rounded-2xl text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
              >
                Cotizador por m² &rarr;
              </button>
            </div>

            {/* Highlights pills */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-800/80 text-left">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">5 Años de Garantía</div>
                  <div className="text-[11px] text-slate-400">Estructura & acabados</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CreditCard className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Pagos PSE / Tarjetas</div>
                  <div className="text-[11px] text-slate-400">100% seguros y rápidos</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
                <Building className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Sede Física Bogotá</div>
                  <div className="text-[11px] text-slate-400">Boyacá Real & Despacho País</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3D Interactive Feature Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative group bg-slate-900/80 border border-slate-700/80 rounded-3xl p-5 shadow-2xl backdrop-blur-xl overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                    Destacado 3D & AR
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                  Despacho Inmediato
                </span>
              </div>

              {/* 3D Visual teaser preview */}
              <div
                onClick={() => onOpenProduct3D(featuredProduct, '3d')}
                className="my-4 h-64 rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border border-slate-800 flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group-hover:border-cyan-500/50 transition-all"
              >
                {/* Visual schematic furniture silhouettes */}
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <div className="absolute inset-0 border-2 border-dashed border-cyan-500/30 rounded-2xl animate-[spin_25s_linear_infinite]" />
                  <div className="w-32 h-36 bg-slate-800/80 border border-cyan-400/40 rounded-xl shadow-2xl flex flex-col justify-between p-2 backdrop-blur-md">
                    <div className="w-full h-3 bg-cyan-400/30 rounded-sm"></div>
                    <div className="space-y-1.5 py-1">
                      <div className="w-full h-1.5 bg-slate-600 rounded"></div>
                      <div className="w-full h-1.5 bg-slate-600 rounded"></div>
                      <div className="w-full h-1.5 bg-slate-600 rounded"></div>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-sm"></div>
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-slate-900/90 border border-slate-700 px-3 py-1.5 rounded-xl backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-xs text-cyan-300 font-semibold">
                    <Rotate3d className="w-4 h-4 text-cyan-400" />
                    <span>Interactuar en 3D / AR</span>
                  </div>
                  <span className="text-[11px] text-slate-400">Click para abrir</span>
                </div>
              </div>

              {/* Product Info */}
              <div>
                <h3 className="text-base font-bold text-white truncate">{featuredProduct.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{featuredProduct.tagline}</p>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Precio Especial</span>
                    <span className="text-lg font-extrabold text-white">
                      ${featuredProduct.priceCop.toLocaleString('es-CO')}{' '}
                      <span className="text-xs font-normal text-slate-400">COP</span>
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onOpenProduct3D(featuredProduct, 'ar')}
                      className="px-3 py-2 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-700/80 text-emerald-300 rounded-xl text-xs font-bold transition flex items-center gap-1"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>AR</span>
                    </button>

                    <button
                      onClick={() => onOpenProduct3D(featuredProduct, '3d')}
                      className="px-3.5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl text-xs font-bold transition"
                    >
                      Ver en 3D
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
