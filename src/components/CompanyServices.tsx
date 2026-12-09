import React from 'react';
import {
  Compass,
  Factory,
  Truck,
  ShieldCheck,
  CheckCircle,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Award,
  Layers,
  Sparkles
} from 'lucide-react';

export const CompanyServices: React.FC = () => {
  return (
    <section id="servicios" className="py-20 bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-800 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>15+ Años Transformando Espacios Comerciales</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            De la Idea al Local en Funcionamiento
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            En <strong>IDL Mobiliario</strong> no solo fabricamos muebles: creamos soluciones de arquitectura comercial que maximizan las ventas, organizan el inventario y cautivan a tus clientes.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition">
            <div className="w-12 h-12 rounded-xl bg-cyan-950/70 border border-cyan-800/80 flex items-center justify-center text-cyan-400 mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">1. Planimetría & Diseño 3D</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Levantamiento en sitio o digital de tu local. Elaboramos planos arquitectónicos y renders 3D para optimizar los recorridos del comprador y cumplir la normativa de salud.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition">
            <div className="w-12 h-12 rounded-xl bg-blue-950/70 border border-blue-800/80 flex items-center justify-center text-blue-400 mb-4">
              <Factory className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">2. Fabricación Computarizada</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Corte CNC milimétrico, termoformado de cantos, soldadura de acero estructural y recubrimiento electrostático micro-pulverizado horneado para máxima durabilidad.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-950/70 border border-emerald-800/80 flex items-center justify-center text-emerald-400 mb-4">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">3. Envíos & Instalación País</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Cuadrillas de montadores expertos que instalan, anclan y entregan tu mobiliario listo para operar en Bogotá, Medellín, Cali, Barranquilla, Eje Cafetero y toda Colombia.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition">
            <div className="w-12 h-12 rounded-xl bg-purple-950/70 border border-purple-800/80 flex items-center justify-center text-purple-400 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">4. Garantía 5 Años</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Respaldo total de fábrica sobre estructuras metálicas, rieles telescópicos, iluminación LED y cristales templados con repuestos originales de cambio rápido.
            </p>
          </div>
        </div>

        {/* Physical Plant & Contact Callout */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Sede Principal & Planta de Producción Bogotá</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Visítanos en Nuestro Taller & Showroom
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Dirección: <strong>Calle 66A # 72 - 41, Barrio Boyacá Real, Bogotá D.C., Colombia.</strong>
              <br />
              Conoce de primera mano las muestras de materiales, acabados antibacteriales, espesores de acero y sistemas de iluminación antes de dar el paso.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>Lunes a Viernes: 7:30 AM - 5:30 PM &bull; Sábados: 8:00 AM - 1:00 PM</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <a
              href="https://wa.me/573174039930?text=Hola%20IDL%20Mobiliario,%20deseo%20agendar%20una%20visita%20a%20su%20showroom%20en%20Boyac%C3%A1%20Real%20Bogot%C3%A1"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Agendar Visita en WhatsApp (+57 317 4039930)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
