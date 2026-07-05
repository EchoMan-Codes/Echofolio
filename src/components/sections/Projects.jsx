import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from '../ui/Magnetic';

const projects = [
  {
    title: 'E-Commerce Experience',
    category: 'Design & Development',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80',
    color: '#b8ff57'
  },
  {
    title: 'Fintech Dashboard',
    category: 'Web Application',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80',
    color: '#ffffff'
  },
  {
    title: 'Immersive Portfolio',
    category: 'Creative Development',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80',
    color: '#8ccc2e'
  }
];

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  return (
    <section id="work" ref={containerRef} className="relative w-full py-24 bg-black">
      <div className="w-full max-w-7xl px-4 mx-auto">
        <div className="flex items-end justify-between mb-20">
          <h2 className="text-sm tracking-widest uppercase text-accent font-mono">
            [ 03 — Selected Works ]
          </h2>
          <p className="text-sm tracking-wide uppercase text-white-dim font-mono hidden md:block">
            Scroll to explore
          </p>
        </div>

        <div className="flex flex-col gap-32">
          {projects.map((project, index) => {
            // Parallax effect for images
            const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
            
            return (
              <div key={index} className="relative flex flex-col md:flex-row gap-8 group">
                
                {/* Image Container with Parallax & Mask */}
                <div className="relative w-full md:w-3/5 aspect-[4/3] overflow-hidden bg-surface-1">
                  <motion.img 
                    style={{ y }}
                    src={project.image} 
                    alt={project.title}
                    className="absolute top-0 left-0 w-full h-[140%] object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 grayscale group-hover:grayscale-0"
                  />
                  {/* View Project Cursor / Button */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 hidden md:block">
                    <Magnetic intensity={0.5}>
                      <div className="w-24 h-24 rounded-full bg-accent text-black flex items-center justify-center font-bold tracking-tight uppercase text-xs cursor-none">
                        View
                      </div>
                    </Magnetic>
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col justify-center w-full md:w-2/5">
                  <p className="mb-4 text-xs font-bold tracking-widest uppercase text-white-dim font-mono">
                    {project.category} // {project.year}
                  </p>
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase font-display text-white transition-colors duration-500 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <div className="mt-8">
                    <a href="#" className="inline-block pb-1 text-sm tracking-widest uppercase border-b border-white/20 hover:border-accent transition-colors font-mono cursor-none text-white">
                      Explore Case Study
                    </a>
                  </div>
                </div>
                
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
