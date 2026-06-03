import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '../types';

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'María Alejandra González',
    location: 'Ciudad de Panamá, Panamá 🇵🇦',
    avatar: 'M',
    quote: 'Llevo 3 meses usándolo en mi apartamento pequeño de Vía España y es la mejor inversión del año. Mi encimera ahora siempre está completamente seca y no me preocupo por insectos ni mosquitos.',
    rating: 5,
    date: 'Hace 4 días',
  },
  {
    id: 'testi-2',
    name: 'Carlos Rodríguez',
    location: 'David, Chiriquí 🇵🇦',
    avatar: 'C',
    quote: 'Lo compré con dudas por el peso de las ollas de presión, pero el acero negro es super grueso y firme. La tapa es genial para tapar los platos cuando salimos el fin de semana. El envío tardó solo 24h.',
    rating: 5,
    date: 'Hace un mes',
  },
  {
    id: 'testi-3',
    name: 'Ana Isabel Martínez',
    location: 'Colón 🇵🇦',
    avatar: 'A',
    quote: '¡Me encanta! Es super higiénico. Mis vecinas se quedan asombradas cuando ven la tapa del escurridor abierta y bien colocada sobre el fregadero. El soporte lateral para cuchillos es super útil.',
    rating: 5,
    date: 'Hace 2 semanas',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-orange-700/40 backdrop-blur-md border-b border-orange-500/20 overflow-hidden font-sans select-none">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 w-full space-y-14">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-yellow-300 text-xs font-black tracking-widest uppercase block animate-pulse">
            CLIENTES FELICES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight uppercase">
            Ellos ya transformaron y organizaron su cocina
          </h2>
          <p className="text-sm sm:text-base text-orange-100 font-semibold max-w-xl mx-auto">
            Únete a las más de 2,300 familias panameñas que disfrutan un hogar más limpio, estético y libre de insectos.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testi, idx) => (
            <motion.div
              key={testi.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Visual Quote mark and Rating */}
                <div className="flex justify-between items-start">
                  <div className="flex gap-0.5 text-yellow-300">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-yellow-300 text-yellow-350" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-white/20 rotate-180" />
                </div>

                <p className="text-xs sm:text-sm text-orange-50 leading-relaxed italic font-semibold">
                  "{testi.quote}"
                </p>
              </div>

              {/* Author footer */}
              <div className="flex items-center gap-3.5 pt-5 mt-5 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-yellow-300 text-orange-950 font-black text-sm flex items-center justify-center">
                  {testi.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-extrabold text-xs sm:text-sm text-white truncate">
                      {testi.name}
                    </h4>
                    <CheckCircle2 className="w-3.5 h-3.5 text-yellow-300 flex-shrink-0" />
                  </div>
                  <div className="flex justify-between items-baseline text-[10px] text-orange-100 font-bold">
                    <span className="truncate">{testi.location}</span>
                    <span className="font-mono whitespace-nowrap">{testi.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
