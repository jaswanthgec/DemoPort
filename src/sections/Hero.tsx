import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ExternalLink, Github, Linkedin, Twitter } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';

interface HeroProps {
  onButtonHover: () => void;
  onButtonLeave: () => void;
}

const Hero: React.FC<HeroProps> = ({ onButtonHover, onButtonLeave }) => {
  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: "https://github.com/jaswanthgec", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/jaswanthkollipara/", label: "LinkedIn" },
    { icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com/jaswanthgec", label: "Twitter" }
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBackground />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-r from-primary-500/30 to-blue-500/30 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-r from-purple-500/30 to-pink-500/30 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      
      <div className="section pt-24 relative z-10">
        <div className="text-center max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 blur-xl opacity-50 animate-pulse" />
              <div className="relative py-2 px-6 bg-background-dark/80 backdrop-blur-xl rounded-full border border-primary-500/20">
                <span className="text-primary-400 text-sm font-medium">Data Scientist | AI Expert</span>
              </div>
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 via-neutral-100 to-neutral-200">
              Jaswanth
            </span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-primary-400 to-secondary-500 glow-text relative">
              Kollipara
              <motion.span
                className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 blur-xl opacity-50"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-neutral-300 text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Crafting data-driven solutions that transform complex challenges into actionable insights.
            Specialized in machine learning, deep learning, and advanced analytics.
          </motion.p>
          
          <motion.div 
            className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <motion.a
              href="#projects"
              className="relative group overflow-hidden btn-primary min-w-[180px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={onButtonHover}
              onMouseLeave={onButtonLeave}
              data-magnetic="true"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View Projects
                <ExternalLink className="w-4 h-4" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-400"
                initial={false}
                animate={{ 
                  y: ["100%", "-100%"]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </motion.a>
            
            <motion.a
              href="#contact"
              className="relative overflow-hidden py-3 px-6 rounded-lg text-neutral-100 border border-neutral-700 hover:border-primary-500 transition-colors duration-300 min-w-[180px] group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={onButtonHover}
              onMouseLeave={onButtonLeave}
              data-magnetic="true"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Contact Me
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.div>
              </span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-primary-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
                animate={{ scale: [0.9, 1], opacity: [0, 1] }}
                exit={{ scale: 0.9, opacity: 0 }}
              />
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary-500/50 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={onButtonHover}
                onMouseLeave={onButtonLeave}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.a 
            href="#about"
            className="flex flex-col items-center group"
            whileHover={{ scale: 1.1 }}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            onMouseEnter={onButtonHover}
            onMouseLeave={onButtonLeave}
          >
            <span className="text-neutral-500 text-sm mb-2 group-hover:text-primary-400 transition-colors">Scroll Down</span>
            <ChevronDown className="text-primary-500 group-hover:text-primary-400 transition-colors" size={20} />
          </motion.a>
        </motion.div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-dark to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;