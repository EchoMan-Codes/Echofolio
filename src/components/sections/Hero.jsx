import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0vh', '50vh']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { y: '100%' },
    show: { y: '0%', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      ref={containerRef}
      className="relative flex items-center justify-center w-full min-h-screen px-4 overflow-hidden"
    >
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center justify-center w-full max-w-7xl"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center justify-center text-center"
        >
          {/* Main Title - Split for animation */}
          <div className="overflow-hidden">
            <motion.h1
              variants={item}
              className="text-[12vw] leading-[0.8] tracking-tighter font-bold uppercase font-display text-accent"
            >
              Creative
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              variants={item}
              className="text-[12vw] leading-[0.8] tracking-tighter font-bold uppercase font-display text-white"
            >
              Developer
            </motion.h1>
          </div>

          {/* Subtitle */}
          <div className="mt-8 overflow-hidden">
            <motion.p
              variants={item}
              className="max-w-md text-sm font-medium tracking-wide text-center uppercase md:text-base text-white-dim font-mono"
            >
              Crafting premium digital experiences with a focus on motion and
              interaction.
            </motion.p>
          </div>
        </motion.div>
      </motion.div>

      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
