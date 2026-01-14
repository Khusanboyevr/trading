import { useEffect } from 'react';
import Lenis from 'lenis';
import Layout from './components/Layout';
import Hero from './sections/Hero';
import Results from './sections/Results';
import Students from './sections/Students';
import About from './sections/About';
import Strategy from './sections/Strategy';
import Contact from './sections/Contact';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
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
      <Hero />
      <Results />
      <Students />
      <Strategy />
      <About />
      <Contact />
    </Layout>
  );
}

export default App;
