import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { FaqItem } from '../types';

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Qué tamaños tienen y cómo sé si cabe en mi fregadero?',
    answer: 'Ofrecemos tres anchos ajustables: 85cm (fregadero estándar de 1 tina), 95cm (doble tina regular), y 105cm (XL doble tina profesional o mesadas anchas). Las patas tienen copas de succión de goma antideslizantes de alta adherencia y se ajustan verticalmente hasta 82cm de altura, cabiendo perfectamente por debajo de cualquier mueble aéreo.',
  },
  {
    id: 'faq-2',
    question: '¿Cómo funciona el método de Pago Contra Entrega?',
    answer: '¡Es el método más seguro! Haces tu pedido rellenando el formulario de compra. Procesamos tus datos y de inmediato nos ponemos en contacto contigo por WhatsApp para agendar el envío. Cuando el camión de reparto llegue a tu puerta con el paquete, revisas tu EscurriPRO™ y realizas el pago en efectivo, transferencia bancaria, o Yappy. ¡Cero riesgo para ti!',
  },
  {
    id: 'faq-3',
    question: '¿Se oxidará o pelará con la humedad constante de los platos?',
    answer: 'No. El EscurriPRO™ está construido con acero de carbono quirúrgico premium con un tratamiento de protección multicapa: base anticorrosiva calcinada y pintura epoxi horneada de alta resistencia texturizada. Resiste agua, jabones químicos de platos y calor sin descascararse ni oxidarse por años. ¡Ofrecemos 30 días de garantía total!',
  },
  {
    id: 'faq-4',
    question: '¿Viene con todos los accesorios organizadores de las fotos?',
    answer: '¡Sí! Al pedir con nuestra oferta especial hoy, el kit incluye totalmente gratis todos los organizadores modulares removibles: el porta-cubiertos microperforado, el soporte posterior seguro para cuchillos grandes, el gancho lateral para colgar tablas de picar, el canastillo para jabones de lavar platos o esponjas, y 6 ganchos colgadores.',
  },
  {
    id: 'faq-5',
    question: '¿Cuánto tiempo tarda en llegar a mi casa?',
    answer: 'Entregamos en 24 a 48 horas hábiles en Ciudad de Panamá, Chorrera y Arraiján. Para provincias del interior (Chiriquí, Coclé, Veraguas, Herrera, Los Santos, Bocas del Toro y Colón) el despacho toma de 2 a 4 días hábiles mediante nuestros transportistas asociados hasta la puerta de tu hogar.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 bg-transparent overflow-hidden font-sans select-none">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 w-full space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-yellow-300 text-xs font-black tracking-widest uppercase block animate-pulse">
            SOPORTE Y AYUDA
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight uppercase">
            Resolvemos todas tus dudas y preguntas
          </h2>
          <p className="text-sm sm:text-base text-orange-100 font-semibold max-w-xl mx-auto">
            ¿Tienes alguna consulta sobre anchos, envíos u especificaciones técnicas? Revisa nuestras respuestas rápidas.
          </p>
        </div>

        {/* FAQs stack */}
        <div className="border border-white/20 rounded-3xl bg-white/10 backdrop-blur-md overflow-hidden divide-y divide-white/10 shadow-2xl">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="transition-all duration-300">
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full text-left p-6 sm:p-7 flex justify-between items-center gap-4 hover:bg-white/5 cursor-pointer select-none"
                >
                  <span className={`font-extrabold text-sm sm:text-base leading-snug transition-colors ${isOpen ? 'text-yellow-300' : 'text-white hover:text-yellow-100'}`}>
                    {item.question}
                  </span>
                  <div className={`p-1.5 rounded-xl bg-orange-800/80 border border-white/10 text-yellow-300 transition-all duration-300 ${isOpen ? 'rotate-180 bg-orange-900 border-white/20' : ''}`}>
                    <ChevronDown className="w-5 h-5 animate-pulse" />
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 sm:p-7 pt-0 text-xs sm:text-sm text-orange-50 leading-relaxed font-semibold bg-black/10">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
