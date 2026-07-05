import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Creative Director',
    text: "Working with this developer was a game changer. The level of detail in the animations and the sheer performance of the site blew our entire team away. True Awwwards material."
  },
  {
    name: 'Marcus Thorne',
    role: 'Founder, TechFlow',
    text: "I've hired many frontend engineers, but few have this understanding of both code and design. They bridged the gap seamlessly and delivered a product that looks and feels incredibly expensive."
  },
  {
    name: 'Elena Rostova',
    role: 'Lead Designer',
    text: "The translation from Figma to the browser was flawless. They even added micro-interactions that I hadn't thought of, elevating the entire user experience. Highly recommended."
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex items-center justify-center w-full py-32 overflow-hidden bg-accent text-black min-h-[70vh]">
      <div className="w-full max-w-5xl px-4 mx-auto text-center">
        <h2 className="mb-20 text-sm tracking-widest uppercase text-black/50 font-mono">
          [ 05 — Client Words ]
        </h2>

        <div className="relative h-[300px] md:h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-full"
            >
              <p className="text-2xl md:text-4xl lg:text-5xl font-medium leading-tight tracking-tight font-display mb-12">
                "{testimonials[index].text}"
              </p>
              <div className="flex flex-col items-center justify-center">
                <h4 className="text-lg font-bold uppercase font-display">{testimonials[index].name}</h4>
                <p className="text-sm font-mono text-black/60 uppercase tracking-widest mt-1">{testimonials[index].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Progress indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button 
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'bg-black w-8' : 'bg-black/20'}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
