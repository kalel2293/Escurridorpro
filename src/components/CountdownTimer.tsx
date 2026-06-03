import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

interface CountdownTimerProps {
  variant: 'bar' | 'card';
}

export default function CountdownTimer({ variant }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: '02',
    minutes: '45',
    seconds: '00',
  });

  useEffect(() => {
    // 2 hours, 45 minutes in milliseconds
    const DEFAULT_DURATION = 2 * 60 * 60 * 1000 + 45 * 60 * 1000;
    const LOCAL_STORAGE_KEY = 'escurripro_promo_timer';

    const getTargetTime = () => {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const time = parseInt(stored, 10);
        // If the stored target time is still in the future and not expired, use it
        if (time > Date.now()) {
          return time;
        }
      }
      // Otherwise, set a new target time starting from now
      const target = Date.now() + DEFAULT_DURATION;
      localStorage.setItem(LOCAL_STORAGE_KEY, target.toString());
      return target;
    };

    let targetTime = getTargetTime();

    const updateTimer = () => {
      let diff = targetTime - Date.now();

      // If progress has exceeded the target time, reset to a new rolling period
      if (diff <= 0) {
        targetTime = Date.now() + DEFAULT_DURATION;
        localStorage.setItem(LOCAL_STORAGE_KEY, targetTime.toString());
        diff = DEFAULT_DURATION;
      }

      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setTimeLeft({
        hours: h.toString().padStart(2, '0'),
        minutes: m.toString().padStart(2, '0'),
        seconds: s.toString().padStart(2, '0'),
      });
    };

    // Run once instantly and then set an interval
    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  if (variant === 'bar') {
    return (
      <div id="countdown-timer-bar" className="flex items-center gap-1 font-mono text-[11px] sm:text-xs">
        <span className="font-sans font-black mr-1 text-orange-950 flex items-center gap-1 shrink-0">
          <Timer className="w-3.5 h-3.5 animate-pulse text-orange-950" />
          OFERTA TERMINA EN:
        </span>
        <span className="bg-orange-950/80 px-1.5 py-0.5 rounded font-bold text-white tracking-wider">
          {timeLeft.hours}h
        </span>
        <span className="text-orange-950/60 font-extrabold">:</span>
        <span className="bg-orange-950/80 px-1.5 py-0.5 rounded font-bold text-white tracking-wider">
          {timeLeft.minutes}m
        </span>
        <span className="text-orange-950/60 font-extrabold">:</span>
        <span className="bg-orange-950/80 px-1.5 py-0.5 rounded font-bold text-yellow-300 tracking-wider animate-pulse">
          {timeLeft.seconds}s
        </span>
      </div>
    );
  }

  // Card Variant for core pricing block
  return (
    <div id="countdown-timer-card" className="flex flex-col items-center sm:items-start gap-2 select-none w-full">
      <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-black text-yellow-300 uppercase tracking-widest">
        <Timer className="w-4 h-4 animate-pulse text-yellow-300 flex-shrink-0" />
        <span>⚡ ¡LA OFERTA ESPECIAL TERMINA HOY EN:</span>
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2">
        <div className="flex flex-col items-center">
          <div className="bg-orange-950/80 border border-yellow-300/30 text-yellow-300 font-mono font-black text-xl sm:text-2xl px-3 py-1.5 rounded-xl shadow-inner min-w-[44px] sm:min-w-[52px] text-center tracking-tight">
            {timeLeft.hours}
          </div>
          <span className="text-[8px] font-bold text-orange-200 uppercase tracking-widest mt-1">Horas</span>
        </div>
        <span className="text-xl sm:text-2xl font-black text-yellow-300 -mt-4">:</span>
        <div className="flex flex-col items-center">
          <div className="bg-orange-950/80 border border-yellow-300/30 text-yellow-300 font-mono font-black text-xl sm:text-2xl px-3 py-1.5 rounded-xl shadow-inner min-w-[44px] sm:min-w-[52px] text-center tracking-tight">
            {timeLeft.minutes}
          </div>
          <span className="text-[8px] font-bold text-orange-200 uppercase tracking-widest mt-1">Minut</span>
        </div>
        <span className="text-xl sm:text-2xl font-black text-yellow-300 -mt-4">:</span>
        <div className="flex flex-col items-center">
          <div className="bg-orange-950/80 border border-yellow-300/30 text-yellow-300 font-mono font-black text-xl sm:text-2xl px-3 py-1.5 rounded-xl shadow-inner min-w-[44px] sm:min-w-[52px] text-center tracking-tight animate-pulse">
            {timeLeft.seconds}
          </div>
          <span className="text-[8px] font-bold text-orange-200 uppercase tracking-widest mt-1">Segun</span>
        </div>
      </div>
    </div>
  );
}
