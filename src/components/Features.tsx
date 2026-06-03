import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Layers, Droplet, Users, Hammer, Flame, Sparkles } from 'lucide-react';
import detailImg from '../assets/images/escurripro_original_model_1780039879553.png';

interface FeatureCardProps {
  key?: string;
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  idx: number;
}

function FeatureCard({ num, title, description, icon, idx }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5, delay: idx * 0.05 }}
      whileHover={{ y: -5 }}
      className="bg-white/10 backdrop-blur-md hover:bg-white/15 border border-white/20 p-6 sm:p-8 rounded-3xl flex flex-col justify-between transition-all group cursor-pointer shadow-lg"
    >
      <div className="space-y-4">
        {/* Top bar with count and icon */}
        <div className="flex justify-between items-center">
          <span className="font-mono text-3xl font-extrabold text-white/30 group-hover:text-yellow-300 tracking-tight transition-colors">
            {num}
          </span>
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-yellow-300 group-hover:bg-yellow-300 group-hover:text-orange-950 transition-all">
            {icon}
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-extrabold text-base sm:text-lg text-white group-hover:text-yellow-300 transition-colors">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-orange-50 leading-relaxed font-semibold">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Features() {
  const coreFeatures = [
    {
      num: '01',
      title: 'Tapa magnética antipolvo',
      description: 'Bloquea insectos, grasa flotante de frituras y polvo ambiental del aire. Tus platos siempre se mantendrán impecables para listos para usar.',
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      num: '02',
      title: 'Doble piso maximizado',
      description: 'Estructura inteligente de 2 niveles: separa platos, tazas, vajilla pesada y sartenes asegurando el máximo flujo de aire.',
      icon: <Layers className="w-5 h-5" />,
    },
    {
      num: '03',
      title: 'Drenaje directo autonivelante',
      description: 'El agua gotas drena directamente dentro del fregadero de cobre o acero inoxidable. Cero charcos, sarro u moho sobre tu encimera.',
      icon: <Droplet className="w-5 h-5" />,
    },
    {
      num: '04',
      title: 'Acero de carbón ultra reforzado',
      description: 'Soporta hasta 65 kg de peso continuo sin doblarse ni torcerse. Recubrimiento de doble sellado que previene óxido y humedad.',
      icon: <Flame className="w-5 h-5" />,
    },
    {
      num: '05',
      title: 'Kit de soportes profesionales',
      description: 'Incluye de regalo: portacuchillos seguro posterior, canastilla escurridora de cubiertos, repisa lateral para tablas y 6 ganchos.',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      num: '06',
      title: 'Instalación modular inmediata',
      description: 'Se arma en solo de 5 minutos, ajustable a fregaderos de cualquier ancho sin necesidad de taladrar o hacer reformas molestas.',
      icon: <Hammer className="w-5 h-5" />,
    },
  ];

  return (
    <section className="py-24 bg-transparent overflow-hidden font-sans select-none" id="caracteristicas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 w-full space-y-16">
        
        {/* Header split details and image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-yellow-300 text-xs font-black tracking-widest uppercase block animate-pulse">
              PROTECCIÓN ABSOLUTA
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight uppercase">
              ¿Por qué el EscurriPRO™ con Tapa es diferente a todo?
            </h2>
            <p className="text-base text-orange-50 leading-relaxed font-semibold">
              Mientras que los escurridores comunes dejan tu vajilla expuesta al polvo nocturno y a moscas portadoras de gérmenes, nuestro sistema cuenta con una <strong>tapa protectora plegable y texturizada</strong> que sella herméticamente tus pertenencias limpias.
            </p>
            <div className="space-y-4 pt-2">
              {[
                'Evita la contaminación cruzada por moscas u mosquitos.',
                'Aprovecha el 100% de la altura de tu grifo o ventana.',
                'Estructura negra con acabado de tarta horneada anti-rayones.',
              ].map((bullet, i) => (
                <div key={i} className="flex gap-2.5 items-start text-sm font-bold text-orange-100">
                  <span className="text-yellow-300 font-black">✓</span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Close up details render card */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="absolute inset-x-0 bottom-[-50px] top-1/2 bg-yellow-300/10 rounded-3xl blur-[80px] pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative max-w-md w-full bg-white/10 backdrop-blur-md border border-white/20 p-4.5 rounded-3xl shadow-2xl flex flex-col group overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-orange-950/40 border border-orange-500/20">
                <img
                  src={detailImg}
                  alt="EscurriPRO™ Detail lid closed"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-3">
                <span className="text-[10px] text-yellow-300 font-extrabold uppercase tracking-widest block mb-1">
                  DETALLE DE LA TAPA
                </span>
                <h4 className="font-extrabold text-white text-base">
                  Acabado estriado de alta densidad y fácil limpieza.
                </h4>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 6 Grid features block */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {coreFeatures.map((feat, i) => (
            <FeatureCard
              key={feat.num}
              num={feat.num}
              title={feat.title}
              description={feat.description}
              icon={feat.icon}
              idx={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
