import React, { useState, useEffect, useCallback, memo } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

interface CustomCursorProps {
  cursorType: 'default' | 'hover';
}

interface MagneticTarget {
  element: HTMLElement;
  rect: DOMRect;
}

const CustomCursor: React.FC<CustomCursorProps> = memo(({ cursorType }) => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [isVisible, setIsVisible] = useState(false);
  const [target, setTarget] = useState<MagneticTarget | null>(null);
  const [magneticActive, setMagneticActive] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      if (target && magneticActive) {
        const { element, rect } = target;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const distance = Math.sqrt(
          Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );
        
        if (distance < 100) {
          const magnetStrength = 0.5;
          const newX = centerX + (e.clientX - centerX) * magnetStrength;
          const newY = centerY + (e.clientY - centerY) * magnetStrength;
          
          requestAnimationFrame(() => {
            cursorX.set(newX);
            cursorY.set(newY);
          });
        }
      }
    },
    [cursorX, cursorY, target, magneticActive]
  );

  const onMouseEnter = useCallback(() => {
    setIsVisible(true);
  }, []);

  const onMouseLeave = useCallback(() => {
    setIsVisible(false);
    cursorX.set(-100);
    cursorY.set(-100);
  }, [cursorX, cursorY]);

  const onFocusChange = useCallback((e: FocusEvent) => {
    const target = e.target as HTMLElement;
    const isInteractive = target.matches('a, button, input, textarea, select, [role="button"]');
    setIsFocused(isInteractive);
  }, []);

  useEffect(() => {
    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('focusin', onFocusChange);
    document.addEventListener('focusout', onFocusChange);

    const magneticElements = document.querySelectorAll<HTMLElement>('[data-magnetic]');
    
    const handleMagneticEnter = (e: Event) => {
      const element = e.currentTarget as HTMLElement;
      setTarget({
        element,
        rect: element.getBoundingClientRect()
      });
      setMagneticActive(true);
    };

    const handleMagneticLeave = () => {
      setTarget(null);
      setMagneticActive(false);
    };

    const handleResize = () => {
      if (target) {
        setTarget({
          element: target.element,
          rect: target.element.getBoundingClientRect()
        });
      }
    };

    magneticElements.forEach(element => {
      element.addEventListener('mouseenter', handleMagneticEnter);
      element.addEventListener('mouseleave', handleMagneticLeave);
    });

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleResize, { passive: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('focusin', onFocusChange);
      document.removeEventListener('focusout', onFocusChange);
      
      magneticElements.forEach(element => {
        element.removeEventListener('mouseenter', handleMagneticEnter);
        element.removeEventListener('mouseleave', handleMagneticLeave);
      });

      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize);
    };
  }, [onMouseMove, onMouseEnter, onMouseLeave, onFocusChange, target]);

  return (
    <>
      <motion.div
        className={`fixed pointer-events-none z-50 mix-blend-difference ${
          !isVisible || isFocused ? 'opacity-0' : ''
        }`}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className={`rounded-full bg-white ${
            cursorType === 'hover' ? 'w-12 h-12' : 'w-8 h-8'
          }`}
          initial={{ scale: 0 }}
          animate={{ 
            scale: isVisible && !isFocused ? 1 : 0,
            opacity: isVisible && !isFocused ? 1 : 0
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 25,
          }}
        />
      </motion.div>
      <motion.div
        className={`fixed pointer-events-none z-50 ${
          !isVisible || isFocused ? 'opacity-0' : ''
        }`}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="w-1 h-1 rounded-full bg-primary-500"
          initial={{ scale: 0 }}
          animate={{ 
            scale: isVisible && !isFocused ? 1 : 0,
            opacity: isVisible && !isFocused ? 1 : 0
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 25,
          }}
        />
      </motion.div>
    </>
  );
});

CustomCursor.displayName = 'CustomCursor';

export default CustomCursor;