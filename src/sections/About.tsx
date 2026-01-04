import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Brain, BarChart2, Code2 } from 'lucide-react';

interface Skill {
  id: string;
  icon: JSX.Element;
  title: string;
  description: string;
}

const skills: Skill[] = [
  { 
    id: 'ai-ml',
    icon: <Brain className="text-primary-500" size={40} aria-hidden="true" />,
    title: 'AI & ML Modeling',
    description: 'Developing sophisticated machine learning models, implementing deep learning solutions, and creating intelligent systems for complex problem-solving.'
  },
  { 
    id: 'data-viz',
    icon: <BarChart2 className="text-secondary-500" size={40} aria-hidden="true" />,
    title: 'Data Processing & Visualization',
    description: 'Transforming raw data into actionable insights through advanced analytics, interactive dashboards, and compelling data storytelling.'
  },
  { 
    id: 'fullstack',
    icon: <Code2 className="text-emerald-500" size={40} aria-hidden="true" />,
    title: 'Java Full Stack Development',
    description: 'Building end-to-end applications using Java Spring Boot, React, and modern cloud technologies with focus on scalability and performance.'
  }
];

const paragraphs = [
  "I'm a passionate software developer with expertise in AI/ML, data science, and full-stack development. My journey in tech has been driven by a deep curiosity for solving complex problems and creating impactful solutions.",
  "With a strong foundation in computer science and hands-on experience in various technologies, I specialize in developing intelligent systems, creating data-driven applications, and building modern web solutions.",
  "I'm constantly learning and adapting to new technologies, with a particular focus on artificial intelligence, machine learning, and cloud computing. My goal is to leverage these technologies to create innovative solutions that make a difference."
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6 }
  }
};

const About: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section 
      id="about" 
      ref={ref} 
      className="section relative"
      aria-labelledby="about-title"
    >
      <SectionHeading 
        title="About Me"
        subtitle="Passionate about creating innovative solutions at the intersection of AI and software development"
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-24">
        {/* About Text - decreased width */}
        <motion.div 
          className="lg:col-span-5 flex flex-col justify-center" // changed from col-span-7
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="space-y-8 text-neutral-200 relative">
            {paragraphs.map((paragraph, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, x: -24 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.13 }}
              >
                {/* Decorative accent bar */}
                <motion.span
                  className="absolute left-0 top-3 h-10 w-1 rounded-full bg-gradient-to-b from-primary-500/80 via-primary-400/40 to-transparent"
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.13 }}
                  aria-hidden="true"
                />
                <div className="ml-5 p-6 rounded-2xl bg-gradient-to-br from-white/5 via-primary-500/10 to-white/0 border border-primary-500/10 shadow-2xl shadow-primary-500/20 backdrop-blur-md relative group hover:bg-primary-500/10 hover:border-primary-400/30 transition-all duration-500">
                  <p className="text-[16px] md:text-[17px] leading-relaxed font-medium text-neutral-200 group-hover:text-primary-100 transition-colors duration-300 drop-shadow-sm">
                    {paragraph}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div 
            className="absolute -left-4 top-1/4 w-1 h-1/3 bg-gradient-to-b from-primary-500/30 via-primary-500/10 to-transparent"
            aria-hidden="true"
          />
        </motion.div>
        
        {/* Skills - increased width */}
        <motion.div 
          className="lg:col-span-7 flex flex-col justify-center" // changed from col-span-5
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h3 className="text-2xl md:text-3xl font-extrabold mb-10 text-neutral-50 flex items-center gap-3 tracking-tight drop-shadow-[0_2px_8px_rgba(99,102,241,0.10)]">
            Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-400">Expertise</span>
            <motion.div 
              className="h-[2px] flex-1 bg-gradient-to-r from-primary-500/50 to-transparent"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              aria-hidden="true"
            />
          </h3>
          <div className="space-y-8">
            {skills.map((skill) => (
              <motion.div 
                key={skill.id}
                className="group relative"
                variants={itemVariants}
                whileHover={{ scale: 1.045, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {/* Gazalling Glow Effect */}
                <motion.div
                  className="absolute -inset-2 rounded-3xl pointer-events-none z-0"
                  initial={{ opacity: 0.7, scale: 1 }}
                  animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.09, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    background: 'radial-gradient(ellipse at 40% 20%, rgba(var(--primary-500-rgb),0.22) 0%, transparent 70%)',
                    filter: 'blur(12px)'
                  }}
                  aria-hidden="true"
                />
                {/* Card Background with Gradient Border */}
                <div 
                  className="absolute inset-0 bg-gradient-to-r from-primary-500/25 via-secondary-500/20 to-primary-500/25 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"
                  aria-hidden="true"
                />
                {/* Card Content */}
                <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-white/10 via-primary-500/10 to-white/5 border border-primary-500/20 shadow-2xl shadow-primary-500/20 backdrop-blur-2xl group-hover:bg-primary-500/10 group-hover:border-primary-400/40 transition-all duration-500 group-hover:scale-[1.04] group-hover:shadow-[0_12px_64px_0_rgba(99,102,241,0.22)] before:absolute before:inset-0 before:rounded-3xl before:pointer-events-none before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-500 before:border-2 before:border-primary-400/30 z-10">
                  <div className="flex items-start gap-6">
                    {/* Icon with animated glow */}
                    <div className="relative flex items-center justify-center">
                      <motion.div
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        initial={{ opacity: 0.7, scale: 1 }}
                        animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.15, 1] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        style={{
                          background: 'radial-gradient(circle at 60% 40%, rgba(var(--primary-500-rgb),0.22) 0%, transparent 70%)',
                          filter: 'blur(8px)'
                        }}
                        aria-hidden="true"
                      />
                      <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-lg shadow-primary-500/10">
                        {skill.icon}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-bold text-neutral-50 mb-2 group-hover:text-primary-400 transition-colors duration-300 tracking-tight">
                        {skill.title}
                      </h4>
                      <p className="text-neutral-400 text-[15px] leading-relaxed group-hover:text-neutral-200 transition-colors duration-300">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      {/* Enhanced Background Effects */}
      <motion.div 
        className="absolute top-1/4 -right-1/3 w-1/2 h-1/2 bg-gradient-to-l from-primary-500/15 to-transparent blur-[140px] rounded-full pointer-events-none"
        initial={{ opacity: 0.25, scale: 0.9 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div 
        className="absolute bottom-1/4 -left-1/3 w-1/2 h-1/2 bg-gradient-to-r from-secondary-500/15 to-transparent blur-[140px] rounded-full pointer-events-none"
        initial={{ opacity: 0.25, scale: 0.9 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
        aria-hidden="true"
      />
      {/* Animated floating sparkles for extra depth */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 w-full h-full z-10"
        initial={{ opacity: 0.13 }}
        animate={{ opacity: [0.13, 0.22, 0.13] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <motion.div
          className="absolute left-1/4 top-1/3 w-2 h-2 rounded-full bg-primary-400/60 blur-[2.5px] animate-pulse"
          animate={{ y: [0, 12, 0], rotate: [0, 360, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute left-1/2 top-2/3 w-1.5 h-1.5 rounded-full bg-primary-300/40 blur-[1.5px] animate-pulse"
          animate={{ x: [0, 8, 0], scale: [1, 1.2, 1], rotate: [0, -45, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[60%] top-1/4 w-1 h-1 rounded-full bg-primary-500/40 blur-[1px] animate-pulse"
          animate={{ y: [0, -8, 0], opacity: [0.5, 0.9, 0.5], x: [0, -3, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[30%] top-[60%] w-1.5 h-1.5 bg-white/80 rounded-full blur-[1.5px]"
          animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7], x: [0, 2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute left-[70%] top-[20%] w-1 h-1 bg-primary-400/80 rounded-full blur-[1px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6], y: [0, 3, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute left-[85%] top-[45%] w-1.5 h-1.5 bg-white/60 rounded-full blur-[1.5px]"
          animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.9, 0.5], x: [0, -2, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        />
      </motion.div>
    </section>
  );
};

export default About;