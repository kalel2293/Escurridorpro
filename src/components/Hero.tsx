import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Star, Truck, Zap } from 'lucide-react';
import heroImg from '../assets/images/escurripro_hero_original_tiled_1780042302236.png';
import CountdownTimer from './CountdownTimer';

interface HeroProps {
  onOpenCheckout: () => void;
}

export default function Hero({ onOpenCheckout }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-8 pb-16 md:py-24 bg-transparent overflow-hidden font-sans select-none">
      {/* Decorative Golden Orbs */}
      <div className="absolute right-[-10%] top-[10%] w-[500px] h-[500px] rounded-full bg-orange-400/20 blur-[120px] pointer-events-none" />
      <div className="absolute left-[-15%] bottom-[-10%] w-[400px] h-[400px] rounded-full bg-yellow-300/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10 w-full">
        {/* Left Side Content (6 cols on lg) */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-300/20 border border-white/20 text-yellow-250 font-black text-xs tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin-slow" />
            <span>★ El Escurridor Más Vendido de Panamá 2026</span>
          </motion.div>

          {/* Golden Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-[1.0] tracking-tight"
          >
            TU VAJILLA <span className="text-yellow-300 italic">SANA</span>, <br /> ORGANIZADA Y LIBRE DE POLVO.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-orange-50 leading-relaxed max-w-xl font-semibold prose prose-invert"
          >
            El <strong>EscurriPRO™</strong> es un escurridor ajustable de doble nivel con <strong>tapa templada integrada</strong>. Protege de insectos, moscas, grasa flotante de frituras y polvo, y drena directo a tu fregadero.
          </motion.p>

          {/* Price Block with vibrant highlights and Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', delay: 0.3 }}
            className="flex flex-col gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 md:p-6 w-full sm:w-[420px] max-w-full shadow-xl"
          >
            <div className="flex items-center gap-5">
              <div className="flex flex-col">
                <span className="text-[10px] text-yellow-300 font-extrabold tracking-widest uppercase mb-1">
                  OFERTA ESTA SEMANA
                </span>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-4xl md:text-5xl font-black text-yellow-300 font-mono">
                    $29.99
                  </span>
                  <span className="text-lg text-white/60 line-through font-mono">
                    $49.99
                  </span>
                </div>
              </div>
              
              <div className="h-12 w-[1px] bg-white/20" />
              
              <div className="flex flex-col items-start gap-1 justify-center">
                <span className="text-xs bg-yellow-300 text-orange-950 font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  -40% OFF
                </span>
                <span className="text-[10px] text-orange-50 font-bold whitespace-nowrap">
                  Ahorras $20.00 hoy
                </span>
              </div>
            </div>

            <hr className="border-white/10 w-full" />

            <div className="w-full">
              <CountdownTimer variant="card" />
            </div>
          </motion.div>

          {/* Interactive CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full sm:w-auto flex flex-col sm:flex-row gap-4 items-center"
          >
            <button
              onClick={onOpenCheckout}
              className="w-full sm:w-auto cursor-pointer relative group bg-[#25D366] hover:bg-[#20bd5c] text-white font-black text-base py-5 px-10 rounded-2xl flex items-center justify-center gap-3 shadow-2xl hover:shadow-green-500/35 active:scale-95 transition-all text-center tracking-normal uppercase"
            >
              <Zap className="w-5 h-5 fill-white animate-pulse" />
              <span>Pedir Contra Entrega por WhatsApp</span>
            </button>
            
            <a
              href="#caracteristicas"
              className="text-orange-50 hover:text-white font-black text-sm tracking-wide font-sans underline py-2 flex items-center gap-1 transition-all"
            >
              Ver características ↓
            </a>
          </motion.div>

          {/* Bullet proofs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-y-3 gap-x-6 pt-4 text-xs font-bold text-orange-100 w-full"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2">
              <Truck className="w-4.5 h-4.5 text-yellow-300 flex-shrink-0" />
              <span>Envío Gratis a todo el país</span>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-2">
              <Shield className="w-4.5 h-4.5 text-yellow-300 flex-shrink-0" />
              <span>Garantía total de 30 días</span>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-2">
              <Star className="w-4.5 h-4.5 text-yellow-300 fill-yellow-300 flex-shrink-0" />
              <span>Aceptamos Pago Contraentrega</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side Image Showcase (5 cols on lg) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 20, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center relative"
        >
          {/* Glow backdrop behind image */}
          <div className="absolute inset-0 bg-yellow-300/20 rounded-3xl filter blur-3xl pointer-events-none" />

          {/* Premium Card framing user image */}
          <div className="relative w-full max-w-sm bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 shadow-2xl flex flex-col overflow-hidden group">
            {/* Gloss shine over card */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />

            {/* Badges on top of image */}
            <div className="absolute top-8 left-8 z-10 flex flex-col gap-1.5">
              <span className="bg-red-500 text-white font-extrabold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded shadow">
                LO MÁS VENDIDO
              </span>
              <span className="bg-yellow-300 text-orange-950 font-black text-[9px] uppercase tracking-wider px-2 py-0.5 rounded shadow">
                ENVÍO GRATIS
              </span>
            </div>

            {/* Simulated Live User Count inside image cards */}
            <div className="absolute bottom-28 left-8 right-8 z-10 bg-orange-950/80 backdrop-blur border border-orange-500/30 rounded-lg py-1.5 px-3 flex items-center justify-between text-[11px] text-white">
              <span className="flex items-center gap-1.5 font-bold">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                <span>37 unidades disponibles</span>
              </span>
              <span className="text-yellow-300 font-extrabold">OFERTA TERMINA HOY</span>
            </div>

            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-orange-900/60 border border-orange-500/30 shadow-inner flex items-center justify-center">
              <img
                src={heroImg}
                alt="EscurriPRO™ Over-the-Sink Premium Rack"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="pt-4 flex justify-between items-center bg-white/10 p-4 rounded-2xl mt-3 border border-white/10">
              <div>
                <h3 className="font-extrabold text-sm tracking-tight text-white uppercase flex items-center gap-1">
                  EscurriPRO™ Premium
                </h3>
                <span className="text-[10px] uppercase tracking-wider text-yellow-300 font-bold block mt-0.5">
                  Con Tapa Protectora
                </span>
              </div>
              <div className="text-right font-mono">
                <div className="text-lg font-bold text-yellow-300">$29.99</div>
                <div className="text-[10px] text-white/50 line-through">$49.99</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
