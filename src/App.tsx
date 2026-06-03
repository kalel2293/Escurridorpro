import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, ShoppingCart, Timer, Headphones, ChevronRight, Check } from 'lucide-react';
import Hero from './components/Hero';
import CountdownTimer from './components/CountdownTimer';
import PainPoints from './components/PainPoints';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import StickyBottomBar from './components/StickyBottomBar';
import NotificationCenter from './components/NotificationCenter';
import CheckoutModal from './components/CheckoutModal';
import { PushNotification, PurchaseDetails } from './types';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [notifications, setNotifications] = useState<PushNotification[]>([
    {
      id: 'init-toast-1',
      title: '🏷️ ¡Oferta Especial Activada!',
      body: '40% de Descuento aplicado para pedidos en Panamá.',
      time: 'Hace un momento',
      type: 'system',
    },
  ]);

  // Handle scroll to toggle the sticky bottom bar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 320) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show exactly 2 client purchase notifications shortly after class loads
  useEffect(() => {
    const timer1 = setTimeout(() => {
      const newNotif1: PushNotification = {
        id: 'social-1',
        title: '🛍️ ¡Nueva compra confirmada!',
        body: 'María G. de Vía España reservó su EscurriPRO™ Estándar (85cm) con Pago Contra Entrega.',
        time: 'Hace un instante',
        type: 'social',
      };
      setNotifications((prev) => [newNotif1, ...prev.slice(0, 3)]);
    }, 6000); // 6 seconds delay

    const timer2 = setTimeout(() => {
      const newNotif2: PushNotification = {
        id: 'social-2',
        title: '🛍️ ¡Nueva compra confirmada!',
        body: 'Carlos R. de David, Chiriquí reservó su EscurriPRO™ Grande (95cm) con Pago Contra Entrega.',
        time: 'Hace un instante',
        type: 'social',
      };
      setNotifications((prev) => [newNotif2, ...prev.slice(0, 3)]);
    }, 18000); // 18 seconds delay

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Dispatch a notification helper
  const addNotification = (title: string, body: string, type: 'social' | 'stock' | 'system' | 'success') => {
    const newNotif: PushNotification = {
      id: `custom-${Date.now()}`,
      title,
      body,
      time: 'Ahora mismo',
      type,
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 3)]);
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Trigger positive confirmation slide and simulated system notifications
  const handleConfirmPurchase = (details: PurchaseDetails) => {
    // 1. Send first instant validation notification
    setTimeout(() => {
      addNotification(
        '🎉 Pedido Recibido Satisfactoriamente',
        `Hola ${details.name}, hemos reservado tu EscurriPRO™ ${details.size}.`,
        'success'
      );
    }, 100);

    // 2. Send second step-redirect warning notification
    setTimeout(() => {
      addNotification(
        '📲 Abriendo WhatsApp Técnico',
        'Coordinaremos el horario de entrega express y la confirmación.',
        'system'
      );
    }, 1200);
  };

  return (
    <div className="bg-gradient-to-b from-orange-600 via-orange-600 to-amber-700 text-white min-h-screen flex flex-col selection:bg-yellow-300 selection:text-orange-950 relative overflow-hidden">
      
      {/* Decorative Vibrant Orbs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-400 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-red-500 rounded-full blur-3xl opacity-30 pointer-events-none" />

      {/* 1. Announcement Scrolling Bar */}
      <div className="bg-gradient-to-r from-yellow-300 to-amber-400 text-orange-950 text-center py-2.5 px-4 text-xs font-black tracking-wide uppercase select-none relative z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-3 md:gap-8 overflow-hidden">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5 shrink-0">
              <Truck className="w-4 h-4" /> Envío Gratis Panamá
            </span>
            <span className="h-3.5 w-[1px] bg-orange-950/20" />
            <span className="flex items-center gap-1.5 shrink-0">
              <ShieldCheck className="w-4 h-4" /> Pago Contra Entrega
            </span>
          </div>
          <span className="hidden md:inline-block h-3.5 w-[1px] bg-orange-950/20" />
          <div className="flex items-center justify-center">
            <CountdownTimer variant="bar" />
          </div>
        </div>
      </div>

      {/* 2. Primary Navigation */}
      <header className="sticky top-0 z-40 bg-orange-700/95 backdrop-blur-md border-b border-orange-500/40 transition-all select-none shadow-lg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-1">
            <span className="font-black text-2xl tracking-tighter text-white font-sans uppercase">
              Escurri<span className="text-yellow-300">PRO</span>™
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 bg-yellow-300/20 border border-yellow-300/30 text-yellow-200 font-extrabold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 animate-ping" />
              <span>OFERTA LIMITADA</span>
            </div>
            
            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="cursor-pointer bg-[#25D366] hover:bg-[#20bd5c] text-white font-black text-xs px-5 py-3 rounded-xl active:scale-95 transition-all w-full sm:w-auto tracking-wide shadow-md"
            >
              COMPRAR AHORA — $29.99
            </button>
          </div>
        </div>
      </header>

      {/* 3. Main Body */}
      <main className="flex-1 relative z-10">
        <Hero onOpenCheckout={() => setIsCheckoutOpen(true)} />
        
        {/* Glow visitor telemetry banner */}
        <div className="bg-orange-700/80 backdrop-blur-sm border-y border-orange-500/30 py-4.5 select-none text-center">
          <div className="max-w-7xl mx-auto px-5 flex items-center justify-center gap-2.5 text-xs font-semibold text-orange-50">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-400" />
            </span>
            <span>
              🔥 <strong className="text-white font-black">14 personas</strong> están completando su pedido en Panamá en este instante. Quedan pocas unidades en descuento.
            </span>
          </div>
        </div>

        <PainPoints />
        <Features />
        
        {/* Dynamic Guarantee Block */}
        <section className="py-20 bg-orange-700/50 backdrop-blur-md relative select-none border-y border-orange-500/20">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 w-full">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-center">
              <div className="w-20 h-20 rounded-full bg-yellow-300/10 border border-yellow-300/30 flex items-center justify-center text-4xl text-yellow-300 shadow-inner flex-shrink-0 animate-bounce-slow">
                🛡️
              </div>
              <div className="space-y-3.5 text-center md:text-left">
                <h3 className="font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                  Garantía Total de Satisfacción por 30 Días
                </h3>
                <p className="text-xs sm:text-sm text-orange-50 leading-relaxed font-normal">
                  Compra con total tranquilidad. Si el EscurriPRO™ no se ajusta de forma perfecta a tu fregadero u tina de cocina, o si consideras que no cumple con tus altas expectativas, te realizamos la devolución íntegra de tu dinero sin preguntas engorrosas. Nosotros nos hacemos cargo del costo de transporte.
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 justify-center md:justify-start text-[10px] sm:text-xs font-bold text-yellow-300 uppercase tracking-wider">
                  <span>✓ Soporte 24/7 de Post-venta</span>
                  <span>•</span>
                  <span>✓ Acero anticorrosión garantizado</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Testimonials />
        <FAQ />

        {/* 4. Secondary Pre-footer CTA */}
        <section className="py-24 bg-gradient-to-b from-orange-600 via-orange-700 to-amber-800 relative overflow-hidden select-none">
          <div className="absolute right-[-10%] bottom-[10%] w-[350px] h-[350px] bg-yellow-300/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute left-[-10%] top-[10%] w-[350px] h-[350px] bg-yellow-300/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10 w-full space-y-8">
            <div className="space-y-4">
              <span className="text-yellow-300 text-xs font-bold tracking-widest uppercase block animate-pulse">
                AHORRA $20.00 HOY
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none">
                ¿Lista para transformar tu fregadero hoy?
              </h2>
              <p className="text-sm sm:text-base text-orange-50 max-w-xl mx-auto font-medium">
                Pide tu EscurriPRO™ hoy con Envío Gratis y realiza tu Pago Contra Entrega en efectivo o Yappy al recibir el producto.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl max-w-sm mx-auto shadow-xl flex justify-between items-center font-mono">
              <div className="text-left">
                <span className="text-[10px] text-orange-100 font-sans font-bold block mb-0.5">PRECIO EXCLUSIVO</span>
                <span className="text-3xl sm:text-4xl font-extrabold text-yellow-300">$29.99</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-orange-200 font-sans font-bold block mb-0.5">PRECIO DE TIENDA</span>
                <span className="text-sm line-through text-orange-300/80">$49.99</span>
              </div>
            </div>

            <div className="max-w-md mx-auto space-y-3">
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="w-full cursor-pointer bg-gradient-to-r from-yellow-300 to-amber-400 hover:from-yellow-200 hover:to-amber-300 text-orange-950 font-black text-sm sm:text-base py-4.5 px-8 rounded-xl flex items-center justify-center gap-2 active:scale-95 hover:shadow-lg hover:shadow-yellow-300/20 transition-all uppercase"
              >
                <ShoppingCart className="w-5 h-5 fill-orange-950" />
                <span>QUIERO PEDIR EL MÍO CON ENVÍO GRATIS</span>
              </button>
              
              <div className="flex justify-center items-center gap-2 text-[10px] font-bold text-yellow-200 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 animate-ping" />
                <span>Oferta de liquidación: Solo quedan 37 unidades hoy</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Footer */}
      <footer className="bg-white text-stone-900 py-12 pb-28 md:pb-20 text-center text-xs font-sans select-none relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.15)]">
        <div className="max-w-7xl mx-auto px-5 space-y-4">
          <p className="font-black text-lg text-orange-600 uppercase tracking-widest font-sans">
            Escurri<span className="text-yellow-500">PRO</span>™
          </p>
          <p className="max-w-sm mx-auto leading-relaxed text-stone-500">
            © 2026 EscurriPRO. Todos los derechos reservados. Distribuidos bajo estricto control de sanidad y garantía de transporte.
          </p>
          <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 text-stone-600 font-bold pt-2">
            <a href="#caracteristicas" className="hover:text-orange-600 transition-colors">Características</a>
            <span>•</span>
            <span className="cursor-pointer hover:text-orange-600 transition-colors" onClick={() => setIsCheckoutOpen(true)}>Garantía de Devolución</span>
            <span>•</span>
            <span className="cursor-pointer hover:text-orange-600 transition-colors" onClick={() => setIsCheckoutOpen(true)}>Soporte Técnico</span>
          </div>
        </div>
      </footer>

      {/* 6. Sticky Mobile Bottom Trigger Bar */}
      <StickyBottomBar
        isVisible={showStickyBar}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        price="$29.99"
      />

      {/* 7. Animated iOS-style Simulated Push Notification Banner display */}
      <NotificationCenter
        notifications={notifications}
        dismissNotification={dismissNotification}
      />

      {/* 8. Slide Over Purchase Modal Drawer */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onConfirmPurchase={handleConfirmPurchase}
      />
    </div>
  );
}
