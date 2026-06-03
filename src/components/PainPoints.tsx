import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Trash2, ShieldAlert, Sparkles, LayoutGrid } from 'lucide-react';
import { PainPoint } from '../types';

const PAIN_POINTS: PainPoint[] = [
  {
    id: 'pain-1',
    icon: '🤮',
    title: 'Exposición a moscas y bacterias',
    description: 'Los platos limpios que quedan secando al aire libre están expuestos a insectos, pelo de mascotas y el polvo flotante natural. ¡Terminas comiendo suciedad!',
  },
  {
    id: 'pain-2',
    icon: '💧',
    title: 'Charcos de agua y hongos',
    description: 'Los escurridores tradicionales acumulan agua estancada que mancha tu encimera de cocina con sarro y genera moho con olor rancio con el paso de los días.',
  },
  {
    id: 'pain-3',
    icon: '😰',
    title: 'Poco espacio y desorden absoluto',
    description: 'Los escurridores comunes ocupan un espacio de trabajo precioso sobre la meseta o encimera. Tu cocina se siente atestada, desorganizada y difícil de limpiar.',
  },
  {
    id: 'pain-4',
    icon: '🍽️',
    title: 'Riesgo de platos astillados',
    description: 'Apilar ollas pesadas encima de copas delicadas en espacios reducidos causa accidentes costosos. Tu vajilla premium se desgasta y raya con facilidad.',
  },
];

export default function PainPoints() {
  return (
    <section className="py-24 bg-orange-700/35 backdrop-blur-md border-b border-orange-500/20 overflow-hidden font-sans select-none">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 w-full">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4.5 mb-16">
          <span className="text-yellow-300 text-xs font-black tracking-widest uppercase block animate-pulse">
            EL CAOS EN LA COCINA
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
            ¿Sufres por alguno de estos molestos problemas en tu hogar?
          </h2>
          <p className="text-sm sm:text-base text-orange-100 font-semibold max-w-xl mx-auto">
            Mantener la vajilla en escurridores tradicionales obsoletos afecta tu salud, tu espacio y la elegancia de tu cocina.
          </p>
        </div>

        {/* Pain points grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PAIN_POINTS.map((pain, idx) => (
            <motion.div
              key={pain.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="group relative bg-white/10 backdrop-blur-md hover:bg-white/15 border border-white/20 p-6 rounded-3xl shadow-2xl flex gap-5 items-start transition-all"
            >
              {/* Highlight bar inside card */}
              <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-yellow-300 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 rounded-l-3xl" />

              {/* Icon Container */}
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-orange-850/60 border border-white/10 flex items-center justify-center text-3xl shadow-inner my-1">
                {pain.icon}
              </div>

              {/* Text content */}
              <div className="space-y-2 flex-1 select-none">
                <h3 className="font-extrabold text-lg text-white group-hover:text-yellow-300 transition-colors">
                  {pain.title}
                </h3>
                <p className="text-xs sm:text-sm text-orange-50 leading-relaxed font-medium">
                  {pain.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
