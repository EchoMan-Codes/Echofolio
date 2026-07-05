import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Word-by-word reveal animation
    const words = textRef.current.querySelectorAll('.word');
    
    gsap.fromTo(
      words,
      { opacity: 0.1, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          end: 'bottom 50%',
          scrub: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const text = "I am a creative developer who bridges the gap between design and engineering. I specialize in building immersive digital experiences that leave a lasting impact through motion, interaction, and premium aesthetics.";
  const words = text.split(' ');

  return (
    <section id="about" ref={containerRef} className="relative flex items-center justify-center w-full min-h-screen px-4 py-24 bg-black">
      <div className="w-full max-w-5xl mx-auto">
        <h2 className="mb-12 text-sm tracking-widest uppercase text-accent font-mono">
          [ 01 — About ]
        </h2>
        
        <p ref={textRef} className="text-3xl md:text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight font-display text-white">
          {words.map((word, i) => (
            <span key={i} className="inline-block mr-[0.25em] word will-change-transform">
              {word}
            </span>
          ))}
        </p>

        <div className="flex justify-end mt-24">
          <div className="w-full max-w-sm space-y-6 md:w-1/3 text-white-dim">
            <p className="font-mono text-sm leading-relaxed">
              Based in the digital realm, I craft high-end web applications that feel more like interactive cinema than traditional websites. 
            </p>
            <p className="font-mono text-sm leading-relaxed">
              My approach focuses on pushing the boundaries of what is possible in the browser, ensuring 60fps performance without sacrificing visual fidelity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
