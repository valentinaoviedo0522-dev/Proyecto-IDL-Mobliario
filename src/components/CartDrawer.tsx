import React from 'react';
import { CartItem } from '../types';
import { COLOMBIAN_CITIES } from '../data/products';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  CreditCard,
  Truck,
  ShieldCheck,
  ArrowRight,
  FileText
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, qty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onOpenCheckout: () => void;
  selectedCity: string;
  onSelectCity: (city: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
  selectedCity,
  onSelectCity,
}) => {
  if (!isOpen) return null;

  const currentCityObj = COLOMBIAN_CITIES.find((c) => c.name === selectedCity) || COLOMBIAN_CITIES[0];
  const shippingCost = items.length === 0 ? 0 : currentCityObj.shippingCost;

  const subtotal = items.reduce((acc, item) => acc + item.product.priceCop * item.quantity, 0);
  const total = subtotal + shippingCost;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between">
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-cyan-950/60 border border-cyan-800/80 rounded-xl text-cyan-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Tu Carrito de Compra</h2>
              <p className="text-xs text-slate-400">
                {items.length === 1 ? '1 producto seleccionado' : `${items.length} productos seleccionados`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-center text-slate-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-semibold text-slate-300">Tu carrito está vacío</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1">
                Explora nuestro catálogo interactivo con realidad aumentada y agrega los muebles para tu farmacia u óptica.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-3.5 bg-slate-950/50 rounded-2xl border border-slate-800/80 flex gap-3 relative group"
              >
                {/* Finish Swatch Box */}
                <div
                  className="w-14 h-14 rounded-xl border border-slate-700/80 shrink-0 flex items-center justify-center shadow-inner relative overflow-hidden"
                  style={{ backgroundColor: item.selectedFinish.colorHex }}
                >
                  <span className="text-[9px] font-mono font-bold text-slate-900 bg-white/80 px-1 py-0.5 rounded">
                    3D
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-slate-600"
                      style={{ backgroundColor: item.selectedFinish.colorHex }}
                    />
                    <span className="text-[11px] text-slate-400 truncate">{item.selectedFinish.name}</span>
                  </div>

                  <div className="flex items-center justify-between mt-2.5">
                    <span className="text-xs font-bold text-cyan-400">
                      ${(item.product.priceCop * item.quantity).toLocaleString('es-CO')} COP
                    </span>

                    {/* Quantity controls */}
                    <div className="flex items-center border border-slate-700 rounded-lg bg-slate-900">
                      <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="px-1.5 py-0.5 text-slate-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-mono font-semibold text-white">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-1.5 py-0.5 text-slate-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => onRemoveItem(item.id)}
                  title="Eliminar del carrito"
                  className="text-slate-500 hover:text-red-400 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}

          {/* Shipping city selection */}
          {items.length > 0 && (
            <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-800">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-cyan-400" />
                <span>Ciudad de Entrega / Despacho:</span>
              </label>
              <select
                value={selectedCity}
                onChange={(e) => onSelectCity(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
              >
                {COLOMBIAN_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} — {c.shippingCost === 0 ? 'Envío GRATIS' : `$${c.shippingCost.toLocaleString('es-CO')} COP`} ({c.estimatedDays})
                  </option>
                ))}
              </select>
              <p className="text-[10px] text-slate-400 mt-1.5">
                *Incluye embalaje industrial especializado de alta protección para cristales y herrajes.
              </p>
            </div>
          )}
        </div>

        {/* Drawer Footer & Checkout Action */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-800 bg-slate-950/70 space-y-3">
            {/* Price Breakdown */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal Mobiliario:</span>
                <span className="font-mono">${subtotal.toLocaleString('es-CO')} COP</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Flete / Logística ({selectedCity.split('/')[0]}):</span>
                <span className="font-mono">
                  {shippingCost === 0 ? (
                    <span className="text-emerald-400 font-bold">GRATIS</span>
                  ) : (
                    `$${shippingCost.toLocaleString('es-CO')} COP`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>IVA (19% discriminado):</span>
                <span className="font-mono">${Math.round(subtotal * 0.19 / 1.19).toLocaleString('es-CO')} COP</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between text-base font-bold text-white">
                <span>Total a Pagar:</span>
                <span className="text-cyan-400 font-mono">${total.toLocaleString('es-CO')} COP</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                onClose();
                onOpenCheckout();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl transition"
            >
              <CreditCard className="w-4 h-4" />
              <span>Proceder al Pago Seguro PSE / Nequi / Tarjeta</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Pasarela Cifrada 256-bit</span>
              </div>
              <span>&bull;</span>
              <span>Factura Electrónica DIAN</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
