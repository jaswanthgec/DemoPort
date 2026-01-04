import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, Linkedin, Twitter, Youtube, FileText, Briefcase, ExternalLink } from 'lucide-react';
import AvatarLogo from './AvatarLogo';

interface FooterProps {
  onLinkHover: () => void;
  onLinkLeave: () => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkHover, onLinkLeave }) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  
  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github size={20} />,
      url: 'https://github.com/jaswanthgec',
      color: 'hover:text-[#2ea043]'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin size={20} />,
      url: 'https://linkedin.com/in/jaswanthkollipara',
      color: 'hover:text-[#0a66c2]'
    },
    {
      name: 'Fiverr',
      icon: <Briefcase size={20} />,
      url: 'https://www.fiverr.com/jaswanth7255',
      color: 'hover:text-[#1DBF73]'
    },
    {
      name: 'Upwork',
      icon: <ExternalLink size={20} />,
      url: 'https://www.upwork.com/freelancers/~019c493567d8e740cc',
      color: 'hover:text-[#14A800]'
    },
    {
      name: 'YouTube',
      icon: <Youtube size={20} />,
      url: 'https://www.youtube.com/@jassugec8106',
      color: 'hover:text-[#FF0000]'
    },
    {
      name: 'Twitter',
      icon: <Twitter size={20} />,
      url: 'https://twitter.com/K_Jaswanth3',
      color: 'hover:text-[#1DA1F2]'
    },
    {
      name: 'Blog',
      icon: <FileText size={20} />,
      url: 'http://kolliparajaswanth.blogspot.com',
      color: 'hover:text-[#FF5722]'
    }
  ];

  return (
    <footer ref={ref} className="relative bg-background-dark border-t border-neutral-800/50 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 flex items-center gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.2 }}
            >
              <AvatarLogo onHover={onLinkHover} onLeave={onLinkLeave} />
            </motion.div>
            <motion.p 
              className="text-neutral-400 mt-2 max-w-sm text-sm"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.3 }}
            >
              Creating beautiful, functional experiences at the intersection of design and code.
            </motion.p>
          </div>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4 }}
          >
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg bg-neutral-900/50 border border-neutral-800/50 ${link.color} transition-all duration-300 hover:border-primary-500/20 group`}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={onLinkHover}
                onMouseLeave={onLinkLeave}
                data-magnetic="true"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
                  {link.icon}
                </div>
                <span className="sr-only">{link.name}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-8 pt-8 border-t border-neutral-800/50 text-center text-neutral-500 text-xs"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p>© {new Date().getFullYear()} Jaswanth Kollipara. All rights reserved.</p>
        </motion.div>
      </div>

      {/* Enhanced background effects */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-gradient-radial from-primary-500/5 to-transparent blur-[100px] pointer-events-none" />
    </footer>
  );
};

export default Footer;