import React, { useState } from 'react';
import {
  Boxes,
  ShoppingBag,
  Camera,
  MessageCircle,
  Menu,
  X,
  Phone,
  Sparkles,
  Calculator
} from 'lucide-react';
import { SectorCategory } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  selectedSector: SectorCategory;
  onSelectSector: (sector: SectorCategory) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  selectedSector,
  onSelectSector,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/85 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Boxes className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-black tracking-tight text-white font-sans">
                    IDL <span className="text-cyan-400">MOBILIARIO</span>
                  </span>
                  <span className="hidden sm:inline-block text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-800">
                    3D & AR
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 tracking-wider uppercase font-mono">
                  Diseño & Fabricación Comercial
                </p>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => {
                onSelectSector('todos');
                scrollTo('catalogo');
              }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
                selectedSector === 'todos'
                  ? 'text-cyan-300 bg-cyan-950/50'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              Catálogo 3D
            </button>

            <button
              onClick={() => {
                onSelectSector('droguerias');
                scrollTo('catalogo');
              }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
                selectedSector === 'droguerias'
                  ? 'text-cyan-300 bg-cyan-950/50'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              Droguerías
            </button>

            <button
              onClick={() => {
                onSelectSector('opticas');
                scrollTo('catalogo');
              }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
                selectedSector === 'opticas'
                  ? 'text-cyan-300 bg-cyan-950/50'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              Ópticas
            </button>

            <button
              onClick={() => {
                onSelectSector('minimercados');
                scrollTo('catalogo');
              }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
                selectedSector === 'minimercados'
                  ? 'text-cyan-300 bg-cyan-950/50'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              Minimercados & Retail
            </button>

            <button
              onClick={() => scrollTo('servicios')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition"
            >
              Servicios & Fábrica
            </button>

            <button
              onClick={() => scrollTo('cotizador')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-cyan-400 hover:bg-cyan-950/40 transition flex items-center gap-1.5"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Cotizador de Proyecto</span>
            </button>
          </nav>

          {/* Right Header Controls: WhatsApp & Cart */}
          <div className="flex items-center gap-3">
            {/* WhatsApp direct call */}
            <a
              href="https://wa.me/573174039930?text=Hola%20IDL%20Mobiliario,%20deseo%20asesor%C3%ADa%20para%20dotar%20mi%20local%20comercial"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 hover:bg-emerald-900/60 transition text-xs font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>+57 317 4039930</span>
            </a>

            {/* Shopping Cart button with badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-white transition shadow-lg flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline text-xs font-bold font-mono">Carrito</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[11px] font-bold flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile burger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-800 space-y-2">
            <button
              onClick={() => {
                onSelectSector('todos');
                scrollTo('catalogo');
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800"
            >
              Catálogo 3D Completo
            </button>
            <button
              onClick={() => {
                onSelectSector('droguerias');
                scrollTo('catalogo');
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800"
            >
              Droguerías & Farmacias
            </button>
            <button
              onClick={() => {
                onSelectSector('opticas');
                scrollTo('catalogo');
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800"
            >
              Ópticas & Salud Visual
            </button>
            <button
              onClick={() => {
                onSelectSector('minimercados');
                scrollTo('catalogo');
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800"
            >
              Minimercados & Retail
            </button>
            <button
              onClick={() => scrollTo('cotizador')}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-cyan-400 hover:bg-slate-800 font-bold"
            >
              Cotizador Inteligente por m²
            </button>
            <button
              onClick={() => scrollTo('servicios')}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800"
            >
              Servicios, Fábrica y Sede Bogotá
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
