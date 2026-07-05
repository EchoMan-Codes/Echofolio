import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    title: 'E-Commerce Experience',
    year: '2024',
    category: 'MASTER',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80',
  },
  {
    title: 'Fintech Dashboard',
    year: '2023',
    category: 'WEB APP',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80',
  },
  {
    title: 'Immersive Portfolio',
    year: '2023',
    category: 'CREATIVE',
    image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80',
  }
];

export default function Projects() {
  const [index, setIndex] = useState(0);

  const nextProject = () => setIndex((prev) => (prev + 1) % projects.length);
  const prevProject = () => setIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section id="work" className="relative flex flex-col md:flex-row w-full min-h-screen bg-[var(--gray-bg)] text-black">
      
      {/* Left Column: Massive Typography */}
      <div className="flex flex-col justify-between w-full p-8 md:w-1/2">
        <div className="flex flex-col mt-12 md:mt-0">
          <h2 className="text-[25vw] md:text-[20vw] font-display font-bold uppercase leading-[0.75] tracking-tighter">SELECTED</h2>
          <h2 className="text-[25vw] md:text-[20vw] font-display font-bold uppercase leading-[0.75] tracking-tighter">WORKS</h2>
        </div>

        <div className="flex justify-between w-full mt-24 text-xs font-bold tracking-widest uppercase md:mt-0 font-mono">
          <span>NUAGEBOI®</span>
          <span>CATALOGUED | 22-25</span>
        </div>
      </div>

      {/* Right Column: Image Slider */}
      <div className="relative flex flex-col w-full p-4 md:p-8 md:w-1/2">
        <div className="relative w-full h-full min-h-[60vh] overflow-hidden bg-black/10">
          
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={projects[index].image}
              alt={projects[index].title}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 object-cover w-full h-full mix-blend-multiply"
            />
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute flex gap-2 top-4 right-4">
            <button onClick={prevProject} className="px-4 py-2 text-xs font-bold tracking-widest text-black uppercase bg-white cursor-none font-mono hover:bg-black hover:text-white transition-colors">
              &lt; PREV
            </button>
            <button onClick={nextProject} className="px-4 py-2 text-xs font-bold tracking-widest text-black uppercase bg-white cursor-none font-mono hover:bg-black hover:text-white transition-colors">
              NEXT &gt;
            </button>
          </div>

          {/* Bottom Details */}
          <div className="absolute bottom-4 left-4 flex justify-between items-end w-[calc(100%-2rem)] text-white">
            <div className="flex flex-col drop-shadow-md">
              <span className="text-xs font-bold font-mono">{projects[index].year}</span>
              <span className="text-sm font-bold uppercase font-mono tracking-widest mt-1">
                {projects[index].title} <span className="text-white/50">/ {projects[index].category}</span>
              </span>
            </div>
            
            <button className="px-4 py-2 text-xs font-bold tracking-widest text-black uppercase bg-white cursor-none font-mono hover:bg-black hover:text-white transition-colors drop-shadow-md">
              VIEW ↗
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}
