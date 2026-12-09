import React, { useState } from 'react';
import { AVAILABLE_FINISHES } from '../data/products';
import { FinishId } from '../types';
import {
  Calculator,
  Store,
  Layers,
  Sparkles,
  Check,
  ArrowRight,
  MessageCircle,
  FileSpreadsheet,
  Building2,
  HardHat
} from 'lucide-react';

export const CustomProjectCalculator: React.FC = () => {
  const [sector, setSector] = useState<'drogueria' | 'optica' | 'minimercado' | 'oficina'>('drogueria');
  const [areaM2, setAreaM2] = useState<number>(65);
  const [finish, setFinish] = useState<FinishId>('blanco-clinico');
  const [includeLighting, setIncludeLighting] = useState<boolean>(true);
  const [includeGaveteros, setIncludeGaveteros] = useState<boolean>(true);
  const [includeCheckout, setIncludeCheckout] = useState<boolean>(true);
  const [installationService, setInstallationService] = useState<boolean>(true);

  // Dynamic calculations based on Colombian commercial fit-out standards
  const baseRatePerM2 = {
    drogueria: 245000,
    optica: 275000,
    minimercado: 195000,
    oficina: 215000,
  }[sector];

  const estimatedGondolas = Math.max(2, Math.round(areaM2 / 12));
  const estimatedCounters = Math.max(1, Math.round(areaM2 / 40));
  const estimatedWallPanels = Math.max(3, Math.round(areaM2 / 8));

  let totalEstimate = areaM2 * baseRatePerM2;
  if (includeLighting) totalEstimate += areaM2 * 35000;
  if (includeGaveteros) totalEstimate += 4890000;
  if (includeCheckout) totalEstimate += 3750000;
  if (installationService) totalEstimate += Math.max(800000, areaM2 * 28000);

  const handleWhatsappQuote = () => {
    const text = encodeURIComponent(
      `Hola equipo IDL Mobiliario! Usé el cotizador en su web para un proyecto de tipo ${sector.toUpperCase()} con área de ${areaM2} m² en acabado ${finish}. El presupuesto estimado preliminar es de $${Math.round(totalEstimate).toLocaleString('es-CO')} COP. Deseo solicitar levantamiento planimétrico 3D y visita técnica a mi local.`
    );
    window.open(`https://wa.me/573174039930?text=${text}`, '_blank');
  };

  return (
    <section id="cotizador" className="py-20 relative bg-slate-950 border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-800 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Simulador de Dotación Comercial 3D</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Cotizador Inteligente de Proyectos a la Medida
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Calcula en tiempo real la inversión estimada para dotar tu droguería, óptica o minimercado según los metros cuadrados de tu local.
          </p>
        </div>

        {/* Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            {/* Step 1: Sector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                1. Tipo de Establecimiento Comercial:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'drogueria', name: 'Droguería / Farmacia' },
                  { id: 'optica', name: 'Óptica & Visión' },
                  { id: 'minimercado', name: 'Minimercado / Retail' },
                  { id: 'oficina', name: 'Recepción / Comercial' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSector(s.id as any)}
                    className={`p-3 rounded-2xl border text-center transition ${
                      sector === s.id
                        ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300 font-bold'
                        : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xs block">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Area slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  2. Área Total del Local Comercial:
                </label>
                <span className="text-base font-mono font-extrabold text-cyan-400">
                  {areaM2} m²
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="350"
                step="5"
                value={areaM2}
                onChange={(e) => setAreaM2(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                <span>20 m² (Local Pequeño)</span>
                <span>80 m² (Estándar)</span>
                <span>200 m² (Cadena)</span>
                <span>350+ m² (Superficie)</span>
              </div>
            </div>

            {/* Step 3: Material finish */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                3. Línea de Acabados Estéticos:
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {AVAILABLE_FINISHES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFinish(f.id)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition ${
                      finish === f.id
                        ? 'border-cyan-400 bg-cyan-950/40 text-white'
                        : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-slate-600 shrink-0"
                      style={{ backgroundColor: f.colorHex }}
                    />
                    <div>
                      <div className="text-xs font-bold truncate">{f.name}</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">{f.materialLabel}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Addon modules */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                4. Módulos & Servicios Incluidos:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/50 border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeLighting}
                    onChange={(e) => setIncludeLighting(e.target.checked)}
                    className="accent-cyan-400 w-4 h-4 rounded"
                  />
                  <span className="text-slate-300">Iluminación LED Arquitectónica 4000K</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/50 border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeGaveteros}
                    onChange={(e) => setIncludeGaveteros(e.target.checked)}
                    className="accent-cyan-400 w-4 h-4 rounded"
                  />
                  <span className="text-slate-300">Torre Gavetero de Medicamentos</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/50 border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeCheckout}
                    onChange={(e) => setIncludeCheckout(e.target.checked)}
                    className="accent-cyan-400 w-4 h-4 rounded"
                  />
                  <span className="text-slate-300">Módulo Checkout POS Ergonómico</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/50 border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={installationService}
                    onChange={(e) => setInstallationService(e.target.checked)}
                    className="accent-cyan-400 w-4 h-4 rounded"
                  />
                  <span className="text-slate-300">Instalación & Cuadrilla en Sitio</span>
                </label>
              </div>
            </div>
          </div>

          {/* Result Card Column (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                PRESUPUESTO PRELIMINAR
              </span>
              <span className="text-[11px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full font-bold">
                Entrega Llave en Mano
              </span>
            </div>

            <div className="my-6">
              <div className="text-xs text-slate-400">Inversión Aproximada Proyectada:</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                ${Math.round(totalEstimate).toLocaleString('es-CO')}
                <span className="text-xs font-normal text-slate-400 ml-1.5 font-sans">COP</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                *Incluye diseño 3D planimétrico, fabricación modular y logística.
              </div>
            </div>

            {/* Estimated breakdown of furniture quantity */}
            <div className="space-y-2.5 p-4 bg-slate-950/70 rounded-2xl border border-slate-800 text-xs">
              <div className="text-slate-300 font-bold mb-2">Dotación Modular Estimada:</div>
              <div className="flex justify-between text-slate-400">
                <span>Góndolas Centrales sugeridas:</span>
                <span className="font-mono text-white">{estimatedGondolas} módulos</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Puntos de Atención / Mostradores:</span>
                <span className="font-mono text-white">{estimatedCounters} unidad(es)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Murales de Exhibición perimetral:</span>
                <span className="font-mono text-white">{estimatedWallPanels} metros lineales</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Tiempo de fabricación estimado:</span>
                <span className="font-mono text-cyan-400">12 a 15 días hábiles</span>
              </div>
            </div>

            {/* Benefits highlights */}
            <div className="mt-6 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Renderizado 3D y distribución de espacio sin costo adicional</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Cumplimiento con normas de Secretarías de Salud e INVIMA</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Financiación directa con 50% de anticipo y saldo contra entrega</span>
              </div>
            </div>

            {/* Call to actions */}
            <div className="mt-8 space-y-3">
              <button
                onClick={handleWhatsappQuote}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-xs shadow-xl transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Solicitar Asesoría & Levantamiento por WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
