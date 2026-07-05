import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 10) + 1;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 500); // slight delay after reaching 100
      }
      setProgress(currentProgress);
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: '-100%' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center w-full h-screen bg-accent"
      >
        <div className="absolute flex justify-between w-full px-6 top-6 text-[10px] md:text-xs font-mono uppercase font-bold tracking-widest text-black">
          <p>PLEASE WAIT / INITIALIZING DATA...</p>
          <p>// L04D1NG: 13 / 114 //</p>
        </div>

        <div className="flex text-black font-display leading-[0.8] tracking-tighter" style={{ fontSize: '40vw' }}>
          <span className="transform scale-y-[1.2] inline-block">{progress < 10 ? `0${progress}` : progress}</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
