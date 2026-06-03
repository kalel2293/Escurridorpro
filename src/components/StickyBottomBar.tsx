import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

interface StickyBottomBarProps {
  isVisible: boolean;
  onOpenCheckout: () => void;
  price: string;
}

export default function StickyBottomBar({ isVisible, onOpenCheckout, price }: StickyBottomBarProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-orange-950/95 border-t border-white/20 p-4.5 shadow-2.5xl backdrop-blur-xl flex items-center justify-between max-w-7xl mx-auto rounded-t-3xl sm:px-8 select-none"
        >
          {/* Sizing description and current promotional price */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="text-[10px] text-orange-200 font-extrabold tracking-widest uppercase">
                OFERTA EXCLUSIVA
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-black text-yellow-300 font-mono">
                {price}
              </span>
              <span className="text-xs text-white/60 line-through font-mono">
                $49.99
              </span>
            </div>
          </div>

          {/* Action button */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onOpenCheckout}
            className="cursor-pointer bg-[#25D366] hover:bg-[#20bd5c] text-white font-black font-sans text-xs sm:text-sm py-3 px-6 sm:px-8 rounded-full flex items-center gap-2 shadow-lg shadow-green-500/20 active:scale-95 transition-all text-center tracking-wide uppercase"
          >
            <ShoppingCart className="w-4 h-4 fill-white" />
            COMPRAR AHORA
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
