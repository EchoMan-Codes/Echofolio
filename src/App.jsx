import { useEffect } from 'react';
import Lenis from 'lenis';
import Layout from './components/layout/Layout';

function App() {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Layout>
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold md:text-6xl tracking-tighter text-accent">
          INITIALIZING DATA...
        </h1>
      </div>
    </Layout>
  );
}

export default App;
