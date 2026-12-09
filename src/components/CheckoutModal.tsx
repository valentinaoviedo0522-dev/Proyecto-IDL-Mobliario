import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CartItem, CheckoutCustomerData, PaymentMethodType, OrderRecord } from '../types';
import { PSE_BANKS } from '../data/products';
import {
  X,
  CreditCard,
  Building,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Printer,
  MessageCircle,
  Truck,
  FileCheck
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  selectedCity: string;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  shippingCost,
  selectedCity,
  onClearCart
}) => {
  if (!isOpen) return null;

  const total = subtotal + shippingCost;

  // Step: 'details' -> 'payment' -> 'processing' -> 'success'
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('pse');

  // Customer form state
  const [customer, setCustomer] = useState<CheckoutCustomerData>({
    fullName: '',
    documentType: 'CC',
    documentNumber: '',
    email: '',
    phone: '',
    companyName: '',
    city: selectedCity.split('/')[0].trim(),
    department: 'Cundinamarca / Colombia',
    address: '',
    notes: ''
  });

  // Payment specific state
  const [pseBank, setPseBank] = useState<string>('Bancolombia');
  const [pseUserType, setPseUserType] = useState<'natural' | 'juridica'>('natural');
  const [nequiPhone, setNequiPhone] = useState<string>('');
  
  // Card state
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardInstallments, setCardInstallments] = useState('1');

  // Completed order
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.fullName || !customer.documentNumber || !customer.email || !customer.phone || !customer.address) {
      alert('Por favor completa todos los campos obligatorios para facturación y entrega.');
      return;
    }
    setStep('payment');
  };

  const handleExecutePayment = () => {
    setStep('processing');
    
    // Simulate gateway verification
    setTimeout(() => {
      const orderId = `IDL-${Math.floor(100000 + Math.random() * 900000)}`;
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 8);

      const record: OrderRecord = {
        orderId,
        createdAt: new Date().toLocaleDateString('es-CO', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        items: [...items],
        subtotalCop: subtotal,
        shippingCop: shippingCost,
        taxCop: Math.round(subtotal * 0.19 / 1.19),
        totalCop: total,
        paymentMethod,
        customer: { ...customer },
        status: 'aprobado',
        estimatedDeliveryDate: deliveryDate.toLocaleDateString('es-CO', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
      };

      setCompletedOrder(record);
      setStep('success');
      onClearCart();

      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }
    }, 2400);
  };

  const handlePrint = () => {
    window.print();
  };

  const openWhatsAppConfirmation = () => {
    if (!completedOrder) return;
    const msg = encodeURIComponent(
      `Hola IDL Mobiliario! He realizado el pedido #${completedOrder.orderId} a nombre de ${completedOrder.customer.fullName} por un valor de $${completedOrder.totalCop.toLocaleString('es-CO')} COP. Ciudad: ${completedOrder.customer.city}. Deseo coordinar la programación de entrega e instalación.`
    );
    window.open(`https://wa.me/573174039930?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="p-5 bg-slate-950/70 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Pasarela de Pago Segura IDL</h3>
              <p className="text-xs text-slate-400">Transacción certificada con cifrado bancario TLS 1.3</p>
            </div>
          </div>
          {step !== 'processing' && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Step: Details Form */}
        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} className="p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Paso 1: Datos de Facturación Electrónica & Entrega
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Total: ${total.toLocaleString('es-CO')} COP
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nombre Completo o Razón Social *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Juan Pérez o Droguería San Mateo SAS"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Tipo & Número de Documento (NIT / C.C.) *
                </label>
                <div className="flex gap-2">
                  <select
                    value={customer.documentType}
                    onChange={(e) => setCustomer({ ...customer, documentType: e.target.value as any })}
                    className="w-24 bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="CC">C.C.</option>
                    <option value="NIT">NIT</option>
                    <option value="CE">C.E.</option>
                    <option value="Pasaporte">Pasap.</option>
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="1020304050"
                    value={customer.documentNumber}
                    onChange={(e) => setCustomer({ ...customer, documentNumber: e.target.value })}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Correo Electrónico (para Factura DIAN) *
                </label>
                <input
                  type="email"
                  required
                  placeholder="gerencia@tufarmacia.com"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Teléfono / Celular (WhatsApp de Entrega) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="310 123 4567"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Dirección de Entrega / Local Comercial *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Carrera 15 # 85-32, Local 102"
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Notas de Instalación o Especificaciones Especiales
                </label>
                <textarea
                  rows={2}
                  placeholder="Indica si requieres instalación en segundo piso, accesos especiales o fecha estimada de apertura de tu local..."
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-slate-400 hover:text-white"
              >
                Volver al carrito
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl text-xs font-bold shadow-lg transition"
              >
                Continuar a Métodos de Pago
              </button>
            </div>
          </form>
        )}

        {/* Step: Payment Selection */}
        {step === 'payment' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <button
                onClick={() => setStep('details')}
                className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Modificar datos</span>
              </button>
              <span className="text-xs font-mono font-bold text-white">
                Total a debitar: ${total.toLocaleString('es-CO')} COP
              </span>
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('pse')}
                className={`p-3 rounded-2xl border text-left transition ${
                  paymentMethod === 'pse'
                    ? 'border-cyan-400 bg-cyan-950/40 ring-1 ring-cyan-400/50'
                    : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                }`}
              >
                <Building className="w-4 h-4 text-cyan-400 mb-1" />
                <div className="text-xs font-bold text-white">PSE</div>
                <div className="text-[10px] text-slate-400">Débito Bancario</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('nequi')}
                className={`p-3 rounded-2xl border text-left transition ${
                  paymentMethod === 'nequi'
                    ? 'border-cyan-400 bg-cyan-950/40 ring-1 ring-cyan-400/50'
                    : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                }`}
              >
                <Smartphone className="w-4 h-4 text-purple-400 mb-1" />
                <div className="text-xs font-bold text-white">Nequi / Daviplata</div>
                <div className="text-[10px] text-slate-400">QR / Push Directo</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('tarjeta')}
                className={`p-3 rounded-2xl border text-left transition ${
                  paymentMethod === 'tarjeta'
                    ? 'border-cyan-400 bg-cyan-950/40 ring-1 ring-cyan-400/50'
                    : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                }`}
              >
                <CreditCard className="w-4 h-4 text-emerald-400 mb-1" />
                <div className="text-xs font-bold text-white">Tarjeta</div>
                <div className="text-[10px] text-slate-400">Crédito / Débito</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('credito_idl')}
                className={`p-3 rounded-2xl border text-left transition ${
                  paymentMethod === 'credito_idl'
                    ? 'border-cyan-400 bg-cyan-950/40 ring-1 ring-cyan-400/50'
                    : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                }`}
              >
                <FileCheck className="w-4 h-4 text-amber-400 mb-1" />
                <div className="text-xs font-bold text-white">IDL Empresas</div>
                <div className="text-[10px] text-slate-400">50% Anticipo</div>
              </button>
            </div>

            {/* Sub-form based on selected payment method */}
            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-3">
              {paymentMethod === 'pse' && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Pago Seguro en Línea (PSE)</span>
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                      Red ACH Colombia
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Selecciona tu Banco o Entidad Financiera:</label>
                    <select
                      value={pseBank}
                      onChange={(e) => setPseBank(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    >
                      {PSE_BANKS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Tipo de Cliente:</label>
                      <select
                        value={pseUserType}
                        onChange={(e) => setPseUserType(e.target.value as any)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="natural">Persona Natural</option>
                        <option value="juridica">Persona Jurídica (Empresa)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Email registrado en PSE:</label>
                      <input
                        type="email"
                        defaultValue={customer.email}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>
                </>
              )}

              {paymentMethod === 'nequi' && (
                <div className="text-center py-2 space-y-3">
                  <span className="text-xs font-bold text-white block">Escanea o confirma notificación Push</span>
                  {/* Simulated Nequi QR */}
                  <div className="w-36 h-36 mx-auto bg-white p-2.5 rounded-xl shadow-lg flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <path
                        d="M10,10 h30 v30 h-30 z M60,10 h30 v30 h-30 z M10,60 h30 v30 h-30 z M20,20 h10 v10 h-10 z M70,20 h10 v10 h-10 z M20,70 h10 v10 h-10 z M45,15 h10 v15 h-10 z M15,45 h15 v10 h-15 z M45,45 h25 v25 h-25 z M75,45 h15 v10 h-15 z M45,75 h15 v15 h-15 z"
                        fill="#20003b"
                      />
                    </svg>
                  </div>
                  <div className="max-w-xs mx-auto text-left">
                    <label className="block text-xs text-slate-400 mb-1">O ingresa tu número Nequi / Daviplata:</label>
                    <input
                      type="tel"
                      placeholder="310 987 6543"
                      value={nequiPhone || customer.phone}
                      onChange={(e) => setNequiPhone(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'tarjeta' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Número de Tarjeta (Visa, Mastercard, Amex):</label>
                    <input
                      type="text"
                      maxLength={19}
                      placeholder="4500 &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 1234"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Nombre como figura en el plástico:</label>
                    <input
                      type="text"
                      placeholder="JUAN PEREZ"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Vencimiento:</label>
                      <input
                        type="text"
                        maxLength={5}
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono text-center focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">CVV / CVC:</label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="&bull;&bull;&bull;"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono text-center focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Cuotas:</label>
                      <select
                        value={cardInstallments}
                        onChange={(e) => setCardInstallments(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="1">1 cuota</option>
                        <option value="3">3 cuotas</option>
                        <option value="6">6 cuotas</option>
                        <option value="12">12 cuotas</option>
                        <option value="24">24 cuotas</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'credito_idl' && (
                <div className="p-3 bg-slate-900/90 rounded-xl border border-amber-600/40 text-xs space-y-2">
                  <div className="font-bold text-amber-300">Plan Corporativo IDL Mobiliario</div>
                  <p className="text-slate-300">
                    Inicia la fabricación de tu mobiliario con el <strong>50% de anticipo</strong> (${Math.round(total / 2).toLocaleString('es-CO')} COP) y cancela el 50% restante contra entrega e instalación en tu local comercial.
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Aplica para compras institucionales y dotaciones completas con factura con NIT.
                  </p>
                </div>
              )}
            </div>

            {/* Total breakdown and Pay Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleExecutePayment}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-extrabold text-sm shadow-xl transition flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4 text-slate-950" />
                <span>Pagar Ahora ${total.toLocaleString('es-CO')} COP</span>
              </button>
            </div>
          </div>
        )}

        {/* Step: Processing animation */}
        {step === 'processing' && (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 mx-auto border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            <h4 className="text-base font-bold text-white">Procesando Transacción Segura...</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Conectando con la pasarela bancaria colombiana. Por favor no cierres ni recargues esta ventana.
            </p>
          </div>
        )}

        {/* Step: Success */}
        {step === 'success' && completedOrder && (
          <div className="p-6 space-y-5">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 bg-emerald-500/20 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
                ¡PAGO APROBADO EXITOSAMENTE!
              </span>
              <h3 className="text-xl font-black text-white mt-1">
                Orden #{completedOrder.orderId}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Hemos enviado la confirmación y factura electrónica a <strong className="text-white">{completedOrder.customer.email}</strong>
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-4 bg-slate-950/70 rounded-2xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Cliente:</span>
                <span className="font-semibold text-white">{completedOrder.customer.fullName} ({completedOrder.customer.documentType} {completedOrder.customer.documentNumber})</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Destino de Entrega:</span>
                <span className="font-semibold text-white">{completedOrder.customer.address}, {completedOrder.customer.city}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Fecha Estimada de Entrega:</span>
                <span className="font-bold text-cyan-400">{completedOrder.estimatedDeliveryDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Pagado:</span>
                <span className="font-mono font-extrabold text-sm text-emerald-400">
                  ${completedOrder.totalCop.toLocaleString('es-CO')} COP
                </span>
              </div>
            </div>

            {/* Post payment actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={openWhatsAppConfirmation}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Coordinar Despacho por WhatsApp</span>
              </button>

              <button
                onClick={handlePrint}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition border border-slate-700"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir Recibo / Factura</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2 text-center text-xs text-slate-400 hover:text-white"
            >
              Cerrar y seguir navegando en IDL Mobiliario
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
