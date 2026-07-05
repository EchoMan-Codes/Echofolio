import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    num: '01',
    title: 'Creative Development',
    desc: 'Bringing ambitious designs to life with buttery smooth WebGL, GSAP, and advanced DOM animations. Building experiences, not just websites.'
  },
  {
    num: '02',
    title: 'Frontend Engineering',
    desc: 'Architecting robust, scalable, and highly performant React/Next.js applications. Clean code, reusable systems, and perfect lighthouse scores.'
  },
  {
    num: '03',
    title: 'UI / UX Design',
    desc: 'Crafting premium, intuitive interfaces with a focus on micro-interactions, bold typography, and cinematic aesthetics.'
  }
];

export default function Services() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={containerRef} className="relative w-full py-32 bg-black border-t border-white/5">
      <div className="w-full max-w-7xl px-4 mx-auto">
        <h2 className="mb-24 text-sm tracking-widest uppercase text-accent font-mono">
          [ 04 — Expertise ]
        </h2>

        <div className="flex flex-col border-t border-white/10">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row items-start md:items-center justify-between py-12 md:py-16 border-b border-white/10 group cursor-none hover:bg-white/5 transition-colors duration-500"
            >
              <div className="flex items-center gap-8 mb-6 md:mb-0 w-full md:w-1/2">
                <span className="text-xl md:text-2xl font-mono text-white-dim group-hover:text-accent transition-colors">
                  {service.num}
                </span>
                <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase font-display text-white">
                  {service.title}
                </h3>
              </div>
              <div className="w-full md:w-1/3">
                <p className="text-sm md:text-base text-white-dim font-mono leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
