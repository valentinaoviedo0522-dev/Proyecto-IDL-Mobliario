import React from 'react';
import {
  Boxes,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowUp
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      {/* Top Banner: Colombian Payment Gateway & Trust */}
      <div className="border-b border-slate-800/80 py-6 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-950 border border-cyan-800 rounded-xl text-cyan-400">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-white text-xs">Comercio Electrónico Seguro & Facturación Electrónica</p>
              <p className="text-[11px] text-slate-400">
                Pagos respaldados por la red bancaria colombiana con emisión automática de factura electrónica DIAN.
              </p>
            </div>
          </div>

          {/* Payment Method Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-white font-mono font-bold text-[10px] border border-slate-700">
              PSE
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-purple-950/80 text-purple-300 font-bold text-[10px] border border-purple-800">
              NEQUI
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-red-950/80 text-red-300 font-bold text-[10px] border border-red-800">
              DAVIPLATA
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-blue-950/80 text-blue-300 font-bold text-[10px] border border-blue-800">
              VISA / MASTERCARD
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-950/80 text-amber-300 font-bold text-[10px] border border-amber-800">
              IDL EMPRESAS 50%
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-slate-950">
                <Boxes className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-white font-sans">
                IDL <span className="text-cyan-400">MOBILIARIO</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Empresa colombiana líder con más de 15 años de trayectoria en el diseño, fabricación computarizada y comercialización de mobiliario especializado para farmacias, ópticas, minimercados y recepción comercial.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Garantía de Fábrica de 5 Años en Estructura</span>
            </div>
          </div>

          {/* Sectores */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Sectores Comerciales</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Droguerías & Farmacias</a></li>
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Ópticas & Salud Visual</a></li>
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Minimercados & Retail</a></li>
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Mostradores & Recepciones</a></li>
              <li><a href="#cotizador" className="hover:text-cyan-400 transition">Proyectos Llave en Mano</a></li>
            </ul>
          </div>

          {/* Tecnología 3D & AR */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Tecnología 3D & AR</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Visor 3D Interactivo 360°</a></li>
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Realidad Aumentada en Vivo</a></li>
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Despiece Arquitectónico</a></li>
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Selector de Acabados & LED</a></li>
              <li><a href="#cotizador" className="hover:text-cyan-400 transition">Simulador por Metros Cuadrados</a></li>
            </ul>
          </div>

          {/* Contacto Oficial */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Sede & Contacto</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Calle 66A # 72 - 41, Barrio Boyacá Real, Bogotá D.C., Colombia</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+57 317 4039930</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>contacto@idlmobiliario.co</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} IDL Mobiliario (idlmobiliario.co). Todos los derechos reservados. Hecho en Colombia con tecnología 3D & AR.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
