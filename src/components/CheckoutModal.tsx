import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, ShoppingBag, CheckCircle, Smartphone, Truck, ShieldCheck, Star } from 'lucide-react';
import { PurchaseDetails } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmPurchase: (details: PurchaseDetails) => void;
}

export default function CheckoutModal({ isOpen, onClose, onConfirmPurchase }: CheckoutModalProps) {
  const [formData, setFormData] = useState<PurchaseDetails>({
    name: '',
    phone: '',
    address: '',
    quantity: 1,
    size: '85cm',
    accessories: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');

  // Pricing details based on size
  const getPrice = (size: string) => {
    switch (size) {
      case '95cm': return 34.99;
      case '105cm': return 39.99;
      default: return 29.99; // 85cm
    }
  };

  const getPriceOld = (size: string) => {
    switch (size) {
      case '95cm': return 59.99;
      case '105cm': return 69.99;
      default: return 49.99; // 85cm
    }
  };

  const currentPrice = getPrice(formData.size) * formData.quantity;
  const currentPriceOld = getPriceOld(formData.size) * formData.quantity;
  const totalSavings = currentPriceOld - currentPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert('Por favor, completa todos los campos requeridos.');
      return;
    }

    setIsSubmitting(true);

    // Call the redirect synchronously within the user-initiated submit thread
    // to guarantee browsers bypass popup blockers for the new tab.
    handleWhatsAppRedirect(true);

    // Continue showing the processing states & transition to success in the landing page
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('success');
      onConfirmPurchase(formData);
    }, 1800);
  };

  const handleWhatsAppRedirect = (autoRedirect: any = false) => {
    const isAuto = autoRedirect === true;
    const total = currentPrice.toFixed(2);
    const text = `🛒 *NUEVO PEDIDO DE ESCURRIPRO™* 🛒\n\n` +
      `¡Hola! Quisiera completar mi compra del *EscurriPRO™*:\n\n` +
      `👤 *Cliente:* ${formData.name}\n` +
      `📞 *Teléfono:* ${formData.phone}\n` +
      `📍 *Dirección de Entrega:* ${formData.address}\n` +
      `📏 *Tamaño Elegido:* ${formData.size}\n` +
      `📦 *Cantidad:* ${formData.quantity} unidad(es)\n` +
      `🎁 *Accesorios Premium:* ${formData.accessories ? 'SÍ (Portacubiertos + Escurridos Laterales)' : 'No'}\n\n` +
      `💵 *TOTAL TRATO:* *$${total} USD*\n` +
      `🚚 *Método de Pago:* Pago contra entrega con Envío Gratis\n\n` +
      `_Por favor, confírmenme el despacho. ¡Gracias!_`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/50760030464?text=${encodedText}`; // Seller number
    
    // Attempt multiple redirections. Opening a new tab is the most professional
    // and standard pattern since it keeps the landing page and success state visible.
    const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    // If window.open was blocked by sandbox permissions, pop-up blockers,
    // or iframe restrictions, use location window overrides.
    if (!win) {
      try {
        if (window.top && window.top !== window) {
          // If we are inside an iframe (like AI Studio preview), redirecting the parent window
          // allows WhatsApp to open natively outside the subframe context.
          window.top.location.href = whatsappUrl;
        } else {
          window.location.href = whatsappUrl;
        }
      } catch (err) {
        // Fallback to updating original document URL in case of cross-origin sandbox blocks
        window.location.href = whatsappUrl;
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={step === 'form' && !isSubmitting ? onClose : undefined}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg bg-orange-900/95 backdrop-blur-md border border-white/20 text-white rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex justify-between items-center bg-orange-950/20">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-yellow-300" />
                <h3 className="font-extrabold text-lg font-sans tracking-tight">
                  {step === 'form' ? 'Confirmar Pedido Sencillo' : '¡Pedido Registrado!'}
                </h3>
              </div>
              {step === 'form' && !isSubmitting && (
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full text-orange-200 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto flex-1 font-sans">
              {step === 'form' ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Package Quick Summary */}
                  <div className="bg-black/25 border border-white/10 rounded-2xl p-4 flex gap-4 items-center">
                    <div className="w-16 h-16 rounded-xl bg-orange-950/40 flex-shrink-0 flex items-center justify-center overflow-hidden border border-white/10">
                      <div className="w-full h-full bg-yellow-300/10 flex items-center justify-center font-black text-yellow-300 text-sm">
                        PRO
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-extrabold text-yellow-300 bg-yellow-300/15 px-2 py-0.5 rounded-full tracking-wide">
                          Oferta Clientes
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-white mt-1 truncate uppercase">
                        EscurriPRO™ Doble Fregadero
                      </h4>
                      <div className="flex justify-between items-baseline mt-1.5">
                        <div className="text-xl font-black text-yellow-300 font-mono">
                          ${(getPrice(formData.size) * formData.quantity).toFixed(2)}
                        </div>
                        <span className="text-xs text-white/50 line-through">
                          ${(getPriceOld(formData.size) * formData.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <hr className="border-white/10" />

                  {/* Form Fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-black text-orange-100 uppercase tracking-wider mb-2">
                        1. Selecciona el Ancho del Fregadero
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: '85cm', label: 'Estándar', size: '85cm', price: '$29.99' },
                          { id: '95cm', label: 'Grande', size: '95cm', price: '$34.99' },
                          { id: '105cm', label: 'Pro-XL', size: '105cm', price: '$39.99' },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, size: item.size as any })}
                            className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                              formData.size === item.size
                                ? 'border-yellow-300 bg-yellow-350/25 text-white shadow-md shadow-yellow-300/10'
                                : 'border-white/15 bg-black/10 text-orange-200 hover:border-white/30 houver:text-white'
                            }`}
                          >
                            <div className="text-xs font-bold">{item.label}</div>
                            <div className="text-sm font-black text-yellow-300 mt-0.5">{item.size}</div>
                            <div className="text-[10px] text-orange-100 font-mono mt-0.5">{item.price}</div>
                          </button>
                        ))}
                      </div>
                      <p className="text-[10px] text-orange-100 mt-1.5 leading-relaxed font-semibold">
                        💡 _Mide el ancho exterior de tu tina antes de elegir. Patas ajustables antideslizantes incluidas._
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black text-orange-100 uppercase tracking-wider mb-2">
                          2. Cantidad
                        </label>
                        <div className="flex items-center bg-black/25 rounded-2xl border border-white/10 p-1">
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, quantity: Math.max(1, formData.quantity - 1) })}
                            className="w-10 h-10 flex items-center justify-center text-lg font-black text-orange-200 hover:text-white hover:bg-white/10 rounded-xl"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center font-bold text-sm font-mono text-white">{formData.quantity}</span>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, quantity: Math.min(5, formData.quantity + 1) })}
                            className="w-10 h-10 flex items-center justify-center text-lg font-black text-orange-200 hover:text-white hover:bg-white/10 rounded-xl"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-black text-orange-100 uppercase tracking-wider mb-2">
                          Garantía Total
                        </label>
                        <div className="h-12 bg-emerald-950/30 border border-emerald-500/20 rounded-2xl flex items-center px-3 gap-2">
                          <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                          <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">
                            30 Días Incluida
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-3 space-y-3">
                      <label className="block text-xs font-black text-orange-100 uppercase tracking-wider">
                        3. Datos de Envío (Pago al Recibir)
                      </label>
                      
                      <div>
                        <input
                          type="text"
                          required
                          placeholder="Nombre y Apellidos completos"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-black/25 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-orange-200/50 focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-all font-sans"
                        />
                      </div>

                      <div>
                        <input
                          type="text"
                          required
                          placeholder="Tu número de teléfono/WhatsApp"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-black/25 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-orange-200/50 focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-all font-sans"
                        />
                      </div>

                      <div>
                        <textarea
                          required
                          rows={2}
                          placeholder="Dirección exacta de despacho (Ciudad, Provincia, Punto de referencia)"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full bg-black/25 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-orange-200/50 focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-all resize-none font-sans"
                        />
                      </div>
                    </div>

                    {/* Accessories Checkbox */}
                    <label className="flex items-center gap-2.5 cursor-pointer bg-black/15 hover:bg-black/25 border border-white/10 p-3 rounded-2xl select-none">
                      <input
                        type="checkbox"
                        checked={formData.accessories}
                        onChange={(e) => setFormData({ ...formData, accessories: e.target.checked })}
                        className="rounded border-white/20 text-yellow-300 focus:ring-0 focus:ring-offset-0 bg-orange-950 w-4 h-4 cursor-pointer accent-yellow-300"
                      />
                      <div className="flex-1">
                        <span className="text-xs font-extrabold block text-white uppercase">
                          🎁 Incluir Kit de Accesorios Completo (GRATIS)
                        </span>
                        <span className="text-[10px] text-orange-100 block">
                          Portacuchillos, canasta de cubiertos, gancho para trapos y tabla de cortar.
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Pricing Overview */}
                  <div className="bg-black/25 rounded-2xl p-4.5 space-y-2.5 border border-white/10">
                    <div className="flex justify-between text-xs text-orange-100 font-semibold">
                      <span>Subtotal unidades</span>
                      <span className="font-mono text-white">${currentPriceOld.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-orange-100 font-semibold">
                      <span>Envío express</span>
                      <span className="text-emerald-400 font-extrabold uppercase tracking-wider font-sans text-[10px]">
                        GRATIS con Pago Contra Entrega
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-yellow-300 font-bold bg-yellow-300/10 px-2.5 py-1 rounded-lg">
                      <span>Tu Ahorro Especial</span>
                      <span className="font-mono">-${totalSavings.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-white/10">
                      <span>Monto Final a pagar</span>
                      <span className="font-mono text-yellow-300 text-xl font-black">${currentPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full relative bg-[#25D366] hover:bg-[#20bd5c] text-white font-black text-sm py-4.5 px-6 rounded-2xl flex items-center justify-center gap-2 hover:shadow-lg active:scale-95 transition-all cursor-pointer font-sans"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent inline-block mr-2" />
                          PROCESANDO TU ORDEN...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 fill-white" />
                          CONFIRMAR CON PAGO CONTRA ENTREGA
                        </>
                      )}
                    </button>
                    <span className="text-[10px] text-center block text-orange-100 font-bold mt-2.5">
                      🔒 Información privada segura. Despachamos de inmediato tras confirmar.
                    </span>
                  </div>
                </form>
              ) : (
                <div className="text-center py-6 space-y-6">
                  {/* Circular Check */}
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse" />
                      <div className="relative w-23 h-23 bg-white/10 border-2 border-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-12 h-12 text-emerald-400" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-2xl font-black tracking-tight text-white uppercase">
                      ¡Pedido Reservado con Éxito!
                    </h4>
                    <p className="text-sm text-orange-50 max-w-sm mx-auto leading-relaxed font-semibold">
                      Hemos registrado tu pedido para <strong className="text-white">{formData.name}</strong>. Para completar el despacho seguro y coordinar la hora de entrega, haz clic en el botón de abajo para conectarte con nuestro WhatsApp de soporte.
                    </p>
                  </div>

                  {/* Step visual order guide */}
                  <div className="bg-black/25 border border-white/10 rounded-2xl p-4.5 divide-y divide-white/10 text-left space-y-3 max-w-sm mx-auto">
                    <div className="flex items-center gap-2.5 pb-2.5">
                      <div className="w-6 h-6 bg-yellow-300 text-orange-950 rounded-full font-black text-xs flex items-center justify-center">1</div>
                      <div className="text-xs">
                        <span className="font-extrabold text-white block">Registraste tus datos en web</span>
                        <span className="text-[10px] text-orange-100 font-bold">Hecho hace unos segundos</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 py-2.5">
                      <div className="w-6 h-6 bg-yellow-300 text-orange-950 rounded-full font-black text-xs flex items-center justify-center">2</div>
                      <div className="text-xs">
                        <span className="font-extrabold text-white block">Envías el mensaje precargado en WhatsApp</span>
                        <span className="text-[10px] text-yellow-300 font-bold">Procediendo en el paso siguiente</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 pt-2.5">
                      <div className="w-6 h-6 bg-orange-750 text-orange-200 rounded-full font-black text-xs flex items-center justify-center">3</div>
                      <div className="text-xs">
                        <span className="font-bold text-orange-200 block">Recibes en tu casa y pagas seguro</span>
                        <span className="text-[10px] text-orange-350 font-semibold">Entregado en 24-48 horas hábiles</span>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Action */}
                  <div className="space-y-3 pt-3">
                    <button
                      onClick={() => handleWhatsAppRedirect(false)}
                      className="w-full bg-[#25D366] hover:bg-[#20bd5c] text-white font-black text-base py-4.5 px-6 rounded-2xl flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all cursor-pointer font-sans"
                    >
                      <Smartphone className="w-5 h-5 fill-white" />
                      ABRIR WHATSAPP PARA CONFIRMAR
                    </button>
                    <button
                      onClick={onClose}
                      className="text-orange-100 hover:text-white text-xs font-bold underline block mx-auto py-1 cursor-pointer"
                    >
                      Cerrar ventana y ver la landing page
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
