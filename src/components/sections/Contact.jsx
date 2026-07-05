import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Contact() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Moves the marquee horizontally as you scroll down
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  return (
    <section id="contact" ref={containerRef} className="relative w-full min-h-screen bg-accent flex flex-col justify-between overflow-hidden text-black pt-24 pb-8">
      
      {/* Massive Scrolling Marquee */}
      <div className="relative flex whitespace-nowrap border-y-2 border-black py-4 mt-12 w-[200vw]">
        <motion.div style={{ x }} className="flex gap-8">
          <h2 className="text-[25vw] font-display font-bold uppercase leading-[0.8] tracking-tighter">
            COLLABORATE LET'S COLLABORATE LET'S COLLABORATE LET'S
          </h2>
        </motion.div>
      </div>

      {/* CTA Box */}
      <div className="flex flex-col items-center justify-center flex-1 px-4 text-center mt-12">
        <h3 className="max-w-2xl text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight font-body leading-tight">
          Have a project in mind? Let's create something extraordinary together.
        </h3>
        
        <button className="mt-12 px-6 py-3 text-sm font-bold tracking-widest uppercase bg-white text-black border-2 border-black flex items-center gap-3 cursor-none hover:bg-black hover:text-white transition-colors">
          GET IN TOUCH <span className="text-lg">↗</span>
        </button>
      </div>

      {/* Footer Info */}
      <div className="flex justify-between items-end px-8 mt-12 text-xs font-bold font-mono uppercase tracking-widest">
        <div className="flex flex-col gap-1 text-left">
          <span>© {new Date().getFullYear()} — HUGO BARON</span>
          <span>ALL RIGHTS RESERVED</span>
        </div>
        
        <div className="text-black/60 hidden md:block">
          MADE BY / AMINE Z.
        </div>
        
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-4 py-2 border-2 border-black bg-white hover:bg-black hover:text-white transition-colors flex items-center gap-2 cursor-none">
          BACK TO TOP <span>^</span>
        </button>
      </div>
    </section>
  );
}
