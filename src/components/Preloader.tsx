import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let val = 0;
    const interval = setInterval(() => {
      val += Math.random() * 18 + 6;
      if (val >= 100) {
        val = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 700);
        }, 400);
      } else {
        setProgress(Math.floor(val));
      }
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-navy overflow-hidden"
        >
          {/* Background aurora blobs */}
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-sapphire/15 rounded-full blur-3xl aurora-blob-1" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sapphire/10 rounded-full blur-3xl aurora-blob-2" />

          {/* Animated grid */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(166,198,216,1) 1px, transparent 1px), linear-gradient(90deg, rgba(166,198,216,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />

          {/* Floating particles */}
          {Array.from({ length: 16 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-sapphire/50 rounded-full"
              style={{ left: `${(i * 6.25) % 100}%`, top: `${(i * 7.1) % 100}%` }}
              animate={{ y: [0, -20, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.15 }}
            />
          ))}

          {/* Logo + brand */}
          <div className="relative mb-10 flex flex-col items-center">
            {/* Outer ring glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative flex items-center justify-center mb-6"
            >
              {/* Pulse ring 1 */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(15,82,186,0.25) 0%, transparent 70%)' }}
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Pulse ring 2 */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(15,82,186,0.15) 0%, transparent 70%)' }}
                animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5, ease: 'easeInOut' }}
              />

              {/* Logo image */}
              <motion.img
                src="/logo.png"
                alt="KHAN SHEHROZ KHAN Logo"
                className="relative z-10 w-28 h-28 md:w-36 md:h-36 object-contain"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                style={{
                  filter: 'drop-shadow(0 0 24px rgba(15,82,186,0.9)) drop-shadow(0 0 48px rgba(15,82,186,0.4))',
                }}
              />
            </motion.div>

            {/* Full name */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.3em' }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-powder-blue/80 text-xs md:text-sm font-semibold uppercase tracking-[0.3em] mb-1"
            >
              Khan Shehroz Khan
            </motion.p>
          </div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="relative w-56 md:w-72"
          >
            <div className="h-px bg-white/10 w-full rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-sapphire to-ice-blue relative overflow-hidden"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/30 w-8 blur-sm"
                  animate={{ x: ['-100%', '300%'] }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
            </div>
            <div className="flex justify-between items-center mt-3">
              <span className="text-powder-blue/30 text-xs uppercase tracking-widest">Loading</span>
              <span className="text-ice-blue text-xs font-bold font-display">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
