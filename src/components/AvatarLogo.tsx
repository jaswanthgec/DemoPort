import React, { useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import gsap from 'gsap';

interface AvatarLogoProps {
  onHover: () => void;
  onLeave: () => void;
}

const AvatarLogo: React.FC<AvatarLogoProps> = ({ onHover, onLeave }) => {
  const logoRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const glowControls = useAnimation();

  useEffect(() => {
    // Create particles
    const particlesContainer = particlesRef.current;
    if (!particlesContainer) return;

    // Clear any existing particles
    particlesContainer.innerHTML = '';

    // Create new particles
    for (let i = 0; i < 12; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full bg-primary-500';
      
      // Random size between 2px and 4px
      const size = Math.random() * 2 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // Random position around the circle
      const angle = Math.random() * Math.PI * 2;
      const distance = 20 + Math.random() * 10;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      particle.style.left = `calc(50% + ${x}px)`;
      particle.style.top = `calc(50% + ${y}px)`;
      particle.style.opacity = '0';
      
      particlesContainer.appendChild(particle);
      
      // Animate each particle
      gsap.set(particle, { opacity: 0, scale: 0 });
      
      gsap.to(particle, {
        opacity: 0.7,
        scale: 1,
        duration: 0.5,
        delay: 0.5 + i * 0.05,
        ease: "power2.out"
      });
      
      // Continuous floating animation
      gsap.to(particle, {
        x: Math.random() * 10 - 5,
        y: Math.random() * 10 - 5,
        duration: 2 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }
    
    // Initial animation for the logo
    gsap.fromTo(logoRef.current, 
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" }
    );

    // Start the glow animation
    glowControls.start({
      boxShadow: [
        '0 0 5px rgba(0, 174, 239, 0.3), 0 0 10px rgba(0, 174, 239, 0.2)',
        '0 0 10px rgba(0, 174, 239, 0.5), 0 0 20px rgba(0, 174, 239, 0.3)',
        '0 0 5px rgba(0, 174, 239, 0.3), 0 0 10px rgba(0, 174, 239, 0.2)'
      ],
      transition: {
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop"
      }
    });
    
  }, [glowControls]);

  // Handle hover animations
  const handleMouseEnter = () => {
    onHover();
    
    // Animate logo on hover
    gsap.to(logoRef.current, {
      scale: 1.1,
      rotate: 5,
      duration: 0.3,
      ease: "power2.out"
    });
    
    // Animate particles on hover
    const particles = particlesRef.current?.children;
    if (particles) {
      gsap.to(Array.from(particles), {
        scale: 1.5,
        opacity: 0.9,
        duration: 0.4,
        stagger: 0.02,
        ease: "power2.out"
      });
    }

    // Enhance glow effect
    glowControls.start({
      boxShadow: '0 0 15px rgba(0, 174, 239, 0.7), 0 0 30px rgba(0, 174, 239, 0.5)',
      scale: 1.05,
      transition: { duration: 0.3, ease: "easeOut" }
    });
  };

  const handleMouseLeave = () => {
    onLeave();
    
    // Animate logo back to normal
    gsap.to(logoRef.current, {
      scale: 1,
      rotate: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)"
    });
    
    // Animate particles back to normal
    const particles = particlesRef.current?.children;
    if (particles) {
      gsap.to(Array.from(particles), {
        scale: 1,
        opacity: 0.7,
        duration: 0.3,
        stagger: 0.01,
        ease: "power2.in"
      });
    }

    // Reset glow effect
    glowControls.start({
      boxShadow: [
        '0 0 5px rgba(0, 174, 239, 0.3), 0 0 10px rgba(0, 174, 239, 0.2)',
        '0 0 10px rgba(0, 174, 239, 0.5), 0 0 20px rgba(0, 174, 239, 0.3)',
        '0 0 5px rgba(0, 174, 239, 0.3), 0 0 10px rgba(0, 174, 239, 0.2)'
      ],
      scale: 1,
      transition: {
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop"
      }
    });
  };

  return (
    <div
      className="relative w-10 h-10 flex items-center justify-center transition-transform duration-300"
      ref={logoRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Particles container */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none z-10"></div>
      
      {/* Avatar container with glow effect */}
      <motion.div 
        className="relative w-full h-full overflow-hidden rounded-full border-2 border-primary-500/50"
        animate={glowControls}
      >
        <motion.img
          src="https://avatars.githubusercontent.com/u/100593255?v=4"
          alt="Jaswanth Kollipara"
          className="w-full h-full object-cover"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 rounded-full bg-gradient-radial from-primary-500/10 to-transparent opacity-70"></div>
      </motion.div>
    </div>
  );
};

export default AvatarLogo;