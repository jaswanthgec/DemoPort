import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Activities from './sections/Activities';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

// Lazy load ParticleBackground
const ParticleBackground = lazy(() => import('./components/ParticleBackground'));

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [cursorType, setCursorType] = useState<'default' | 'hover'>('default');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useGSAP(() => {
    if (isMobile) return; // Don't initialize magnetic effect on mobile

    // Initialize magnetic effect for all elements with data-magnetic="true"
    const magneticElements = document.querySelectorAll<HTMLElement>('[data-magnetic="true"]');
    const magneticStrength = 0.3;
    const magneticEffects = new Map<string, gsap.core.Tween>();
    
    const handleMouseMove = (e: MouseEvent, element: HTMLElement) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = element.getBoundingClientRect();
      
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      const existingEffect = magneticEffects.get(element.id);
      if (existingEffect) {
        existingEffect.kill();
      }
      
      const newEffect = gsap.to(element, {
        x: x * magneticStrength,
        y: y * magneticStrength,
        duration: 0.3,
        ease: "power2.out"
      });
      
      magneticEffects.set(element.id, newEffect);
    };
    
    const handleMouseLeave = (element: HTMLElement) => {
      const existingEffect = magneticEffects.get(element.id);
      if (existingEffect) {
        existingEffect.kill();
      }
      
      const newEffect = gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
      
      magneticEffects.set(element.id, newEffect);
    };
    
    magneticElements.forEach((element, index) => {
      // Ensure each element has a unique ID for tracking
      if (!element.id) {
        element.id = `magnetic-${index}`;
      }
      
      const boundMouseMove = (e: MouseEvent) => handleMouseMove(e, element);
      const boundMouseLeave = () => handleMouseLeave(element);
      
      element.addEventListener('mousemove', boundMouseMove);
      element.addEventListener('mouseleave', boundMouseLeave);
      
      // Store the bound functions for cleanup
      element.dataset.boundMouseMove = boundMouseMove.toString();
      element.dataset.boundMouseLeave = boundMouseLeave.toString();
    });

    return () => {
      // Cleanup all GSAP animations and event listeners
      magneticElements.forEach(element => {
        const effect = magneticEffects.get(element.id);
        if (effect) {
          effect.kill();
        }
        
        const boundMouseMove = element.dataset.boundMouseMove;
        const boundMouseLeave = element.dataset.boundMouseLeave;
        
        if (boundMouseMove) {
          element.removeEventListener('mousemove', Function(boundMouseMove) as EventListener);
        }
        if (boundMouseLeave) {
          element.removeEventListener('mouseleave', Function(boundMouseLeave) as EventListener);
        }
      });
      
      magneticEffects.clear();
    };
  }, [isMobile]);
  
  const handleLinkHover = () => {
    if (!isMobile) {
      setCursorType('hover');
    }
  };

  const handleLinkLeave = () => {
    if (!isMobile) {
      setCursorType('default');
    }
  };

  return (
    <>
      <a href="#main" className="skip-to-content">
        Skip to main content
      </a>
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : (
          <>
            {!isMobile && <CustomCursor cursorType={cursorType} />}
            <div className="min-h-screen bg-gradient-to-b from-background-dark to-background-light overflow-hidden">
              <div className="circuit-overlay grid-pattern min-h-screen">
                <Suspense fallback={null}>
                  <ParticleBackground />
                </Suspense>
                <Navbar onLinkHover={handleLinkHover} onLinkLeave={handleLinkLeave} />
                <main id="main" tabIndex={-1}>
                  <Hero onButtonHover={handleLinkHover} onButtonLeave={handleLinkLeave} />
                  <About />
                  <Experience onLinkHover={handleLinkHover} onLinkLeave={handleLinkLeave} />
                  <Projects onLinkHover={handleLinkHover} onLinkLeave={handleLinkLeave} />
                  <Activities onLinkHover={handleLinkHover} onLinkLeave={handleLinkLeave} />
                  <Skills />
                  <Education />
                  <Contact onInputHover={handleLinkHover} onInputLeave={handleLinkLeave} />
                </main>
                <Footer onLinkHover={handleLinkHover} onLinkLeave={handleLinkLeave} />
              </div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;