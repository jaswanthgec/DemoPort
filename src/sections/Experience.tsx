import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

interface ExperienceProps {
  onLinkHover?: () => void;
  onLinkLeave?: () => void;
}

interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  skills: string[];
  link: string;
}

const experiences: Experience[] = [
  {
    id: 'cognizant',
    role: 'Associate – Machine Learning',
    company: 'Cognizant Technology Solutions',
    period: 'June 2025 – Present',
    location: 'Hyderabad, India',
    description: [
      'Worked as an Associate – Data Science, applying machine learning and data science concepts within PEGA based enterprise solutions, achieving ~20% improvement in process efficiency through intelligent automation.',
      'Designed and optimized data-driven workflows integrating ML-based decisioning and rule intelligence, reducing manual intervention by ~30% and improving decision accuracy by ~15%.',
      'Reviewed and validated system logic to ensure scalability, reliability, and ethical compliance, contributing to ~25% improvement in overall system performance and maintainability.'
    ],
    skills: ['Machine Learning', 'Data Science', 'PEGA', 'Intelligent Automation', 'ML-based Decisioning', 'Rule Intelligence', 'System Optimization'],
    link: 'https://www.cognizant.com'
  },
  {
    id: 'megaminds',
    role: 'Python Data Science Developer',
    company: 'MEGAMINDS IT SERVICES',
    period: 'Sep 2022 - Apr 2025',
    location: 'India',
    description: [
      'Developed and evaluated CNN-based deep learning models for healthcare image classification using TensorFlow, achieving ~90% accuracy through effective data preprocessing and hyperparameter tuning.',
      'Improved overall model performance by ~20% by applying ensemble techniques (AdaBoost, LightGBM), PCA, and advanced feature engineering methods including EDA and data wrangling.',
      'Analyzed and validated datasets using performance metrics, and communicated insights through Power BI dashboards, improving stakeholder understanding and decision-making speed by ~40–50%.'
    ],
    skills: ['Python', 'Deep Learning', 'CNN', 'TensorFlow', 'AdaBoost', 'LightGBM', 'PCA', 'Feature Engineering', 'EDA', 'Power BI', 'Data Wrangling'],
    link: 'http://megamindsit.in/'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
};

// Constant styles for shimmer and accent for reusability
const shimmerAccentStyle = {
  background: 'linear-gradient(180deg, transparent 0%, rgba(var(--primary-500-rgb),0.28) 35%, rgba(var(--primary-500-rgb),0.65) 65%, transparent 100%)',
  filter: 'blur(6px) brightness(1.2) saturate(1.5)'
};

const Experience: React.FC<ExperienceProps> = ({ onLinkHover, onLinkLeave }) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="experience"
      ref={ref}
      className="section relative overflow-hidden py-24 md:py-32 bg-gradient-to-b from-neutral-950 via-neutral-900/95 to-neutral-950"
      aria-labelledby="experience-title"
    >
      {/* Parallax background accent */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 w-1/3 h-full z-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 30%, rgba(var(--primary-500-rgb),0.10) 0%, transparent 70%)'
        }}
        initial={{ opacity: 0.2, x: -40 }}
        animate={{ opacity: 0.35, x: 0 }}
        transition={{ duration: 1.8, delay: 0.2 }}
        aria-hidden="true"
      />
      {/* Animated background grid with parallax */}
      <motion.div
        className="absolute inset-0 opacity-10 z-0"
        style={{
          backgroundImage: 'radial-gradient(circle at center, rgba(var(--primary-500-rgb), 0.13) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
        initial={{ backgroundPositionY: 0 }}
        animate={{ backgroundPositionY: [0, 32, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      />
      <div className="max-w-6xl mx-auto px-2 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          <SectionHeading
            title="Experience"
            subtitle="Transforming data into intelligent solutions with machine learning and data science"
          />
        </motion.div>
        
        <motion.div
          className="mt-20 relative"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Ultra-modern vertical timeline line with enhanced effects */}
          <div className="absolute left-[-32px] md:left-[7%] top-0 bottom-0 flex flex-col items-center z-30 w-14">
            {/* Main glowing line with enhanced layered gradients */}
            <div className="relative w-2.5 h-full rounded-full bg-gradient-to-b from-primary-300 via-primary-500/90 via-primary-600/70 to-transparent shadow-[0_0_60px_16px_rgba(99,102,241,0.35)]">
              {/* Enhanced outer glow layers */}
              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-14 h-full bg-primary-500/15 blur-3xl rounded-full pointer-events-none" />
              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-10 h-full bg-primary-400/20 blur-2xl rounded-full pointer-events-none" />
              {/* Enhanced animated shimmer with multiple layers */}
              <motion.div
                className="absolute left-1/2 w-14 h-24 -translate-x-1/2 rounded-full bg-gradient-to-b from-white/90 via-primary-300/70 to-transparent opacity-80 blur-2xl pointer-events-none"
                initial={{ top: 0 }}
                animate={{ top: "85%" }}
                transition={{ duration: 3.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              />
              <motion.div
                className="absolute left-1/2 w-10 h-16 -translate-x-1/2 rounded-full bg-gradient-to-b from-primary-400/80 via-primary-500/50 to-transparent opacity-60 blur-xl pointer-events-none"
                initial={{ top: 0 }}
                animate={{ top: "75%" }}
                transition={{ duration: 2.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
              />
            </div>
          </div>

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="relative mb-24 last:mb-0 md:ml-[7%] pl-14 md:pl-28"
              variants={itemVariants}
            >
              {/* Enhanced gazalling timeline circle */}
              <motion.div
                className="absolute left-[-40px] md:left-0 top-0 z-50 flex items-center justify-center"
                style={{ minWidth: '52px', minHeight: '52px' }}
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.15, ease: "easeInOut" }}
              >
                {/* Multi-layered glow */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0.9, scale: 1 }}
                  animate={{ opacity: [0.9, 1, 0.9], scale: [1, 1.3, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  style={{ zIndex: 1 }}
                >
                  <div className="w-20 h-20 rounded-full bg-primary-400/25 blur-2xl pointer-events-none" />
                  <div className="w-16 h-16 rounded-full bg-primary-500/30 blur-lg pointer-events-none absolute" />
                </motion.div>
                {/* Ultra-modern dot with enhanced pulse, reflection, and hover effect */}
                <motion.div
                  className="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary-200 via-primary-500 to-primary-800 shadow-[0_0_80px_32px_rgba(99,102,241,0.6)] flex items-center justify-center border-2 border-primary-400/90 transition-all duration-500 group-hover:scale-125 group-hover:shadow-[0_0_100px_40px_rgba(99,102,241,0.85)] group-hover:border-primary-300/100"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.15, type: "spring", stiffness: 200 }}
                >
                  {/* Enhanced animated pulse rings */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary-400/60 blur-[8px] pointer-events-none"
                    animate={{ opacity: [0.9, 0.2, 0.9], scale: [1, 1.5, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary-300/40 blur-[4px] pointer-events-none"
                    animate={{ opacity: [0.7, 0.15, 0.7], scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  />
                  {/* Enhanced reflection highlight */}
                  <div className="absolute left-3 top-2.5 w-7 h-2.5 rounded-full bg-white/95 blur-[2.5px] opacity-95 pointer-events-none" />
                  <div className="absolute left-2 top-1.5 w-4 h-1.5 rounded-full bg-white/60 blur-[1px] opacity-80 pointer-events-none" />
                  {/* Enhanced core dot with inner glow */}
                  <div className="relative w-8 h-8 rounded-full bg-white shadow-[0_0_28px_10px_rgba(99,102,241,0.9)] z-10 ring-2 ring-primary-400/50" />
                  <div className="absolute inset-0 rounded-full bg-primary-400/30 blur-[3px] z-5" />
                </motion.div>
              </motion.div>
              <div className="group relative">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <motion.h3
                      className="text-xl md:text-2xl font-extrabold text-neutral-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-300 group-hover:to-primary-400 transition-all duration-300 tracking-tight drop-shadow-[0_2px_12px_rgba(99,102,241,0.15)]"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.2 + 0.1 }}
                    >
                      {exp.role}
                    </motion.h3>
                    <motion.a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-base md:text-lg text-primary-400 hover:text-primary-300 transition-all duration-300 font-semibold underline underline-offset-4 decoration-primary-400/50 hover:decoration-primary-300/70 hover:underline-offset-6"
                      onMouseEnter={onLinkHover}
                      onMouseLeave={onLinkLeave}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.2 + 0.2 }}
                      whileHover={{ x: 2 }}
                    >
                      {exp.company}
                      <ExternalLink size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 group-hover:scale-110" />
                    </motion.a>
                  </div>
                  <motion.div
                    className="flex items-center gap-6 text-sm md:text-base text-neutral-300/90"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                  >
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 backdrop-blur-sm">
                      <Calendar size={15} className="text-primary-400/90" />
                      <span className="font-medium">{exp.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 backdrop-blur-sm">
                      <MapPin size={15} className="text-primary-400/90" />
                      <span className="font-medium">{exp.location}</span>
                    </span>
                  </motion.div>
                </div>

                {/* Ultra-modern content card with enhanced glassmorphism */}
                <motion.div
                  className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-white/[0.08] via-primary-500/[0.12] to-white/[0.04] border border-primary-500/25 shadow-2xl shadow-primary-500/25 backdrop-blur-3xl group-hover:bg-gradient-to-br group-hover:from-white/[0.12] group-hover:via-primary-500/[0.18] group-hover:to-white/[0.06] group-hover:border-primary-400/50 transition-all duration-700 group-hover:scale-[1.02] group-hover:shadow-[0_20px_80px_0_rgba(99,102,241,0.4)] before:absolute before:inset-0 before:rounded-3xl before:pointer-events-none before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-700 before:bg-gradient-to-br before:from-primary-400/10 before:via-transparent before:to-transparent after:absolute after:inset-0 after:rounded-3xl after:pointer-events-none after:opacity-0 group-hover:after:opacity-100 after:transition-opacity after:duration-700 after:bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.15),transparent_70%)]"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 + 0.4 }}
                >
                  {/* Animated gradient overlay */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 pointer-events-none"
                    style={{
                      background: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, transparent 50%, rgba(99,102,241,0.05) 100%)'
                    }}
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />
                  <ul className="space-y-4 text-base md:text-lg text-neutral-100/95 mb-8 font-medium leading-relaxed relative z-10">
                    {exp.description.map((item, i) => (
                      <motion.li
                        key={i}
                        className="relative pl-7 group/item"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 + 0.5 + i * 0.1 }}
                      >
                        <div className="absolute left-0 top-[0.9em] w-5 h-[2.5px] bg-gradient-to-r from-primary-400 via-primary-500 to-primary-400/50 rounded-full group-hover/item:w-8 group-hover/item:bg-gradient-to-r group-hover/item:from-primary-300 group-hover/item:via-primary-400 group-hover/item:to-primary-500 transition-all duration-500 shadow-[0_0_8px_rgba(99,102,241,0.5)] group-hover/item:shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
                        <span className="relative z-10">{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2.5 relative z-10">
                    {exp.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        className="px-4 py-2 text-xs md:text-sm rounded-full bg-gradient-to-r from-primary-500/30 via-primary-400/20 to-primary-500/30 text-primary-100 font-semibold border border-primary-500/40 shadow-lg shadow-primary-500/20 hover:border-primary-400/80 hover:bg-gradient-to-r hover:from-primary-500/40 hover:via-primary-400/30 hover:to-primary-500/40 hover:shadow-xl hover:shadow-primary-500/30 hover:scale-105 transition-all duration-300 tracking-wide backdrop-blur-sm"
                        initial={{ opacity: 0, y: 8, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: index * 0.2 + 0.6 + i * 0.07 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Subtle background effects */}
      {/* Remove the radial and grid backgrounds */}
      {/* <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(var(--primary-500-rgb), 0.05) 0%, transparent 70%)'
        }}
        aria-hidden="true"
      /> */}
      {/* <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at center, rgba(var(--primary-500-rgb), 0.13) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.12 }}
        transition={{ duration: 2 }}
        aria-hidden="true"
      /> */}
      {/* Enhanced shimmer and accent on timeline */}
      <motion.div
        className="pointer-events-none absolute left-[-38px] md:left-[5.5%] top-0 bottom-0 w-20 z-40"
        style={shimmerAccentStyle}
        initial={{ backgroundPositionY: 0, opacity: 0.7 }}
        animate={{ backgroundPositionY: [0, 120, 0], opacity: [0.7, 0.95, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      {/* Animated shimmer highlight */}
      <motion.div
        className="pointer-events-none absolute left-[-18px] md:left-[7.5%] top-0 w-12 h-36 z-50 rounded-full"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(var(--primary-500-rgb),0.38) 60%, transparent 100%)',
          opacity: 0.92,
          filter: 'blur(12px) brightness(1.2)'
        }}
        initial={{ top: 0 }}
        animate={{ top: "80%" }}
        transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        aria-hidden="true"
      />
      {/* Modern animated floating particles and sparkles */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 w-full h-full z-10"
        initial={{ opacity: 0.18 }}
        animate={{ opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <motion.div
          className="absolute left-1/4 top-1/3 w-3 h-3 rounded-full bg-primary-400/60 blur-[3px] animate-pulse"
          animate={{ y: [0, 18, 0], rotate: [0, 360, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute left-1/2 top-2/3 w-2 h-2 rounded-full bg-primary-300/40 blur-[2px] animate-pulse"
          animate={{ x: [0, 10, 0], scale: [1, 1.3, 1], rotate: [0, -45, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[60%] top-1/4 w-1.5 h-1.5 rounded-full bg-primary-500/40 blur-[1.5px] animate-pulse"
          animate={{ y: [0, -10, 0], opacity: [0.5, 0.9, 0.5], x: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Sparkle effects with more variation */}
        <motion.div
          className="absolute left-[30%] top-[60%] w-1.5 h-1.5 bg-white/90 rounded-full blur-[1.5px]"
          animate={{ scale: [1, 1.9, 1], opacity: [0.7, 1, 0.7], x: [0, 3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute left-[70%] top-[20%] w-1 h-1 bg-primary-400/90 rounded-full blur-[1px]"
          animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6], y: [0, 4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute left-[85%] top-[45%] w-2 h-2 bg-white/70 rounded-full blur-[2px]"
          animate={{ scale: [1, 1.7, 1], opacity: [0.5, 0.9, 0.5], x: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        />
      </motion.div>
    </section>
  );
};

export default Experience;