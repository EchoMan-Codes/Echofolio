import { motion } from 'framer-motion';
import Magnetic from '../ui/Magnetic';

const navLinks = [
  { title: 'Work', href: '#work' },
  { title: 'About', href: '#about' },
  { title: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="fixed top-0 left-0 z-50 flex items-center justify-between w-full px-8 py-6 mix-blend-difference"
    >
      {/* Logo */}
      <div className="text-xl font-bold tracking-tighter uppercase font-display text-accent">
        <Magnetic intensity={0.2}>
          <a href="#" className="p-2 cursor-none">
            Echofolio©
          </a>
        </Magnetic>
      </div>

      {/* Links */}
      <nav className="hidden gap-8 md:flex">
        {navLinks.map((link, index) => (
          <Magnetic key={index} intensity={0.2}>
            <a
              href={link.href}
              className="relative p-2 text-sm font-medium tracking-wide uppercase transition-colors text-white-dim hover:text-white font-mono cursor-none group"
            >
              {link.title}
              <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-accent transition-all duration-300 ease-out group-hover:w-full group-hover:left-0"></span>
            </a>
          </Magnetic>
        ))}
      </nav>

      {/* Mobile Menu Toggle (Minimal) */}
      <div className="md:hidden">
        <Magnetic intensity={0.2}>
          <button className="flex flex-col gap-1.5 p-2 cursor-none">
            <span className="block w-6 h-[1.5px] bg-white"></span>
            <span className="block w-6 h-[1.5px] bg-white"></span>
          </button>
        </Magnetic>
      </div>
    </motion.header>
  );
}
