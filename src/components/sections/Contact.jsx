import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from '../ui/Magnetic';

export default function Contact() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '0%']);

  return (
    <section id="contact" ref={containerRef} className="relative w-full bg-black min-h-screen flex flex-col justify-end overflow-hidden pb-12">
      <motion.div style={{ y }} className="w-full max-w-7xl px-4 mx-auto flex flex-col justify-end h-full mt-32">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
          <p className="text-sm tracking-widest uppercase text-white-dim font-mono">Available for freelance opportunities</p>
        </div>

        <h2 className="text-[12vw] leading-[0.8] tracking-tighter font-bold uppercase font-display text-white hover:text-accent transition-colors duration-500 cursor-none inline-block">
          Let's Talk
        </h2>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mt-20 border-t border-white/10 pt-12">
          <div className="flex gap-12 mb-12 md:mb-0">
            <div className="flex flex-col gap-4">
              <h4 className="text-xs tracking-widest uppercase text-white-dim font-mono">Socials</h4>
              <div className="flex flex-col gap-2">
                <Magnetic intensity={0.2}><a href="#" className="text-xl font-display font-medium text-white hover:text-accent transition-colors cursor-none">Twitter</a></Magnetic>
                <Magnetic intensity={0.2}><a href="#" className="text-xl font-display font-medium text-white hover:text-accent transition-colors cursor-none">LinkedIn</a></Magnetic>
                <Magnetic intensity={0.2}><a href="#" className="text-xl font-display font-medium text-white hover:text-accent transition-colors cursor-none">GitHub</a></Magnetic>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-xs tracking-widest uppercase text-white-dim font-mono">Contact</h4>
              <div className="flex flex-col gap-2">
                <Magnetic intensity={0.2}><a href="mailto:hello@example.com" className="text-xl font-display font-medium text-white hover:text-accent transition-colors cursor-none">hello@example.com</a></Magnetic>
                <Magnetic intensity={0.2}><a href="tel:+1234567890" className="text-xl font-display font-medium text-white hover:text-accent transition-colors cursor-none">+1 234 567 890</a></Magnetic>
              </div>
            </div>
          </div>

          <div className="text-sm font-mono text-white-dim flex flex-col items-start md:items-end gap-2">
            <p>© {new Date().getFullYear()} Echofolio.</p>
            <p>Designed & Developed with ♥</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
