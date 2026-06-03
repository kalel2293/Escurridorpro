import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, CheckCircle2, ShoppingCart, AlertTriangle, Sparkles } from 'lucide-react';
import { PushNotification } from '../types';

interface NotificationCenterProps {
  notifications: PushNotification[];
  dismissNotification: (id: string) => void;
}

export default function NotificationCenter({
  notifications,
  dismissNotification,
}: NotificationCenterProps) {
  return (
    <div className="fixed top-4 right-4 left-4 md:left-auto md:w-96 z-[9999] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {notifications.map((notif) => {
          // Select icon and color scheme based on notification type
          let Icon = Bell;
          let bgColor = 'bg-orange-950/95';
          let borderColor = 'border-yellow-300/30';
          let iconColor = 'text-yellow-300';

          if (notif.type === 'success') {
            Icon = CheckCircle2;
            bgColor = 'bg-emerald-950/95';
            borderColor = 'border-emerald-500/30';
            iconColor = 'text-emerald-400';
          } else if (notif.type === 'stock') {
            Icon = AlertTriangle;
            bgColor = 'bg-red-950/95';
            borderColor = 'border-red-500/30';
            iconColor = 'text-red-400';
          } else if (notif.type === 'social') {
            Icon = ShoppingCart;
            bgColor = 'bg-orange-900/95';
            borderColor = 'border-yellow-300/40';
            iconColor = 'text-yellow-300';
          } else if (notif.type === 'system') {
            Icon = Sparkles;
            bgColor = 'bg-amber-950/95';
            borderColor = 'border-amber-500/30';
            iconColor = 'text-amber-400';
          }

          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.2 } }}
              className={`pointer-events-auto w-full p-4 rounded-2xl shadow-2xl border ${borderColor} ${bgColor} backdrop-blur-xl flex gap-3.5 items-start`}
            >
              <div className="p-2.5 rounded-xl bg-black/30">
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-extrabold text-xs text-orange-200 tracking-wider uppercase">
                    EscurriPRO™
                  </span>
                  <span className="text-[10px] text-orange-200 font-bold">
                    {notif.time}
                  </span>
                </div>
                <h4 className="text-sm font-black text-white leading-tight mb-1">
                  {notif.title}
                </h4>
                <p className="text-xs text-orange-50 font-semibold leading-relaxed">
                  {notif.body}
                </p>
              </div>

              <button
                onClick={() => dismissNotification(notif.id)}
                className="text-orange-200 hover:text-white transition-colors p-1 cursor-pointer"
                aria-label="Cerrar notificación"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
