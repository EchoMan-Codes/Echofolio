import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaReact, FaVuejs, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import { SiVite, SiTailwindcss, SiFramer, SiGreensock, SiThreedotjs, SiTypescript } from 'react-icons/si';

const skillCategories = [
  {
    title: 'Frontend Engine',
    skills: [
      { name: 'React', icon: FaReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Vite', icon: SiVite },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ]
  },
  {
    title: 'Motion & 3D',
    skills: [
      { name: 'GSAP', icon: SiGreensock },
      { name: 'Framer Motion', icon: SiFramer },
      { name: 'Three.js', icon: SiThreedotjs },
      { name: 'Lenis', icon: null }, 
    ]
  },
  {
    title: 'Tools & Others',
    skills: [
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Vue.js', icon: FaVuejs },
      { name: 'Git', icon: FaGitAlt },
    ]
  }
];

export default function Skills() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 12 } }
  };

  return (
    <section id="skills" className="relative w-full py-24 bg-black" ref={containerRef}>
      <div className="w-full max-w-5xl px-4 mx-auto">
        <h2 className="mb-16 text-sm tracking-widest uppercase text-accent font-mono">
          [ 02 — Arsenal ]
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-16 md:grid-cols-3"
        >
          {skillCategories.map((category, i) => (
            <div key={i} className="flex flex-col gap-6">
              <h3 className="text-xl font-medium tracking-tight text-white font-display">
                {category.title}
              </h3>
              <div className="flex flex-col gap-3">
                {category.skills.map((skill, j) => (
                  <motion.div
                    key={j}
                    variants={itemVariants}
                    whileHover={{ x: 10, color: 'var(--accent)' }}
                    className="flex items-center gap-4 py-3 border-b cursor-none border-white/10 text-white-dim transition-colors group"
                  >
                    <div className="text-xl group-hover:scale-110 transition-transform duration-300">
                      {skill.icon ? <skill.icon /> : <div className="w-5 h-5 rounded-full border border-current" />}
                    </div>
                    <span className="text-sm tracking-wider uppercase font-mono">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
