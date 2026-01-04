import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import AvatarLogo from './AvatarLogo';

interface NavbarProps {
  onLinkHover: () => void;
  onLinkLeave: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLinkHover, onLinkLeave }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollY } = useScroll();
  
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).offsetHeight;
        const sectionId = section.getAttribute('id') || '';

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Activities', href: '#activities' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled 
          ? 'h-[60px] md:h-[70px] bg-background-dark/60 backdrop-blur-2xl border-b border-white/5 shadow-lg' 
          : 'h-[60px] md:h-[70px] bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <nav className="h-full max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <motion.a 
          href="#home"
          className="text-neutral-50 relative group z-50"
          data-magnetic="true"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AvatarLogo onHover={onLinkHover} onLeave={onLinkLeave} />
        </motion.a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              className={`relative px-3 py-2 text-base font-medium tracking-[0.5px] transition-all duration-300 rounded-lg ${
                activeSection === item.href.slice(1)
                  ? 'text-neutral-50 bg-white/5'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
              onMouseEnter={onLinkHover}
              onMouseLeave={onLinkLeave}
              whileHover={{ scale: 1.05, y: -2 }}
              style={{ 
                textShadow: activeSection === item.href.slice(1) ? '0 0 20px rgba(255,255,255,0.5)' : 'none',
              }}
              data-magnetic="true"
            >
              {item.name}
              {activeSection === item.href.slice(1) && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-primary-400/10 rounded-lg -z-10"
                  layoutId="activeSection"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button 
          className="md:hidden min-h-[44px] min-w-[44px] p-2 rounded-full bg-primary-500/10 backdrop-blur-sm border border-primary-500/20 z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          onMouseEnter={onLinkHover}
          onMouseLeave={onLinkLeave}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          data-magnetic="true"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileMenuOpen ? 'close' : 'menu'}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {mobileMenuOpen ? (
                <X size={24} className="text-primary-500" />
              ) : (
                <Menu size={24} className="text-primary-500" />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.button>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="fixed inset-0 bg-background-dark/95 backdrop-blur-2xl md:hidden z-40"
              initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
              animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
              exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            >
              <nav className="flex flex-col items-center justify-center h-full gap-6 relative">
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent opacity-50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  exit={{ opacity: 0 }}
                />
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className={`relative text-[16px] font-medium tracking-[0.5px] min-h-[44px] flex items-center gap-2 px-4 py-2 rounded-lg ${
                      activeSection === item.href.slice(1)
                        ? 'text-primary-400 bg-primary-500/10'
                        : 'text-neutral-400'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                    onMouseEnter={onLinkHover}
                    onMouseLeave={onLinkLeave}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.05, x: 10 }}
                  >
                    {item.name}
                    {activeSection === item.href.slice(1) && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-primary-400/5 rounded-lg -z-10"
                        layoutId="activeMobileSection"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <motion.div
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      animate={{ x: activeSection === item.href.slice(1) ? [0, 3, 0] : 0 }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <ChevronRight size={16} className={activeSection === item.href.slice(1) ? 'text-primary-400' : 'text-neutral-500'} />
                    </motion.div>
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navbar;