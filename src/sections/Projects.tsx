import React, { useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { ExternalLink, Github, Sun, Moon } from 'lucide-react';
import { useRef } from 'react';

interface ProjectsProps {
  onLinkHover: () => void;
  onLinkLeave: () => void;
}

const Projects: React.FC<ProjectsProps> = ({ onLinkHover, onLinkLeave }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  
  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'uiux', name: 'UI/UX Design' },
    { id: 'web', name: 'Web Development' },
    { id: 'ai', name: 'ML/AI' }
  ];
  
  // Example: Mark the first project as "New" and the second as "Featured"
  const projects = [
    {
      id: 'medscript',
      title: 'MedScript',
      description: 'A healthcare application that uses machine learning to analyze prescriptions and provide medication information. Implemented OCR technology to extract text from handwritten prescriptions.',
      image: 'https://github.com/jaswanthgec/Clinnovators/blob/main/Screenshot%202025-06-05%20185432.png?raw=true',
      categories: ['ai', 'web'],
      technologies: ['Python', 'TensorFlow', 'Flask', 'React', 'OCR API'],
      demoUrl: '#',
      githubUrl: 'https://github.com/jaswanthgec/MedScript',
      badge: 'New',
    },
    {
      id: 'automated-exam',
      title: 'Automated Online Exam System',
      description: 'An AI-powered online examination platform with automated proctoring using computer vision. Features face detection, object detection, and real-time monitoring.',
      image: 'https://media.licdn.com/dms/image/sync/v2/D5627AQF4mnQY0FX2dw/articleshare-shrink_1280_800/articleshare-shrink_1280_800/0/1722706666653?e=1749733200&v=beta&t=rmF4l62fJH3yJpa_s8sg7K752EcHB0nxGohSvF2afKI',
      categories: ['ai', 'web'],
      technologies: ['Python', 'OpenCV', 'TensorFlow', 'Flask', 'Streamlit'],
      demoUrl: 'https://www.linkedin.com/posts/jaswanthkollipara_onlinecourses-proctoring-machinelearning-activity-7225555888621637633-Jahc',
      githubUrl: 'https://github.com/jaswanthgec/Automated-Online-Exam',
      badge: 'Featured',
    },
    {
      id: 'Trend Visual Pro',
      title: 'Visual Trend Pro',
      description: 'A Streamlit-based application for scanning and processing visualizations by taking large data and converting it into graphs and charts. Features real-time barcode detection and data management.',
      image: 'https://github.com/jaswanthgec/Clinnovators/blob/main/Screenshot%202025-06-05%20190227.png?raw=true',
      categories: ['web', 'ai'],
      technologies: ['Python', 'OpenCV', 'Streamlit', 'Data Analysis'],
      demoUrl: 'https://bar-code-scanner-attandence-git.streamlit.app/',
      githubUrl: 'https://github.com/jaswanthgec/Bar-Code-Scanner'
    },
    {
      id: 'cyber-sphinx',
      title: 'Cyber Sphinx',
      description: 'An advanced cybersecurity system integrating AI for threat detection and data encryption. Features real-time monitoring and automated response mechanisms.',
      image: 'https://github.com/jaswanthgec/Clinnovators/blob/main/Screenshot%202025-06-05%20190624.png?raw=true',
      categories: ['ai', 'web'],
      technologies: ['Python', 'Machine Learning', 'Cryptography', 'Network Security'],
      demoUrl: 'https://www.linkedin.com/posts/jaswanthkollipara_cybersecurityevolution-aiincyberdefense-dataencryption-activity-7240305535525232641-ZcPn',
      githubUrl: '#'
    },
    {
      id: 'joco-robot',
      title: 'JoCo Robot Smart Luggage',
      description: 'An IoT-based smart luggage system that follows its owner automatically. Features obstacle avoidance, GPS tracking, and smartphone integration.',
      image: 'https://media.licdn.com/dms/image/v2/D4D22AQGe4k_Jj145gg/feedshare-shrink_1280/feedshare-shrink_1280/0/1709176791209?e=1752105600&v=beta&t=b5vA_AfyjarW24zmRv5ja1TthukgzxDb6C1ND2BCajw',
      categories: ['web'],
      technologies: ['Arduino', 'IoT', 'Sensors', 'Mobile App'],
      demoUrl: 'https://www.linkedin.com/posts/jaswanthkollipara_project-jocorobot-srgec-activity-7193250647490678784-fb3R',
      githubUrl: '#'
    },
    {
      id: 'multilingual-enunciation',
      title: 'Enhancing Multilingual Enunciation',
      description: 'A language learning platform that helps users improve pronunciation across multiple languages using AI and speech recognition.',
      image: 'https://media.licdn.com/dms/image/v2/D4D22AQH1AsqwXyWDkw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1709176790212?e=1752105600&v=beta&t=Ub56sRYyCPrXFIGS9GFiWzlslESfqkMZ5wOxkQdujq0',
      categories: ['ai', 'web'],
      technologies: ['Python', 'Speech Recognition', 'NLP', 'Web Audio API'],
      demoUrl: 'https://docs.google.com/presentation/d/1C5owSsWzfF6IZNolJCvRgQkGU4ULVRsQTY24LY-lu1k/present',
      githubUrl: '#'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.categories.includes(activeFilter));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  // Animated project count
  const projectCount = filteredProjects.length;

  // Light/Dark mode toggle (placeholder)
  const [darkMode, setDarkMode] = useState(false);

  return (
    <section id="projects" ref={ref} className="section relative">
      {/* Animated Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <SectionHeading 
          title="Projects"
          subtitle="Explore a selection of my work showcasing my skills and experience."
        />
      </motion.div>

      {/* Light/Dark mode toggle button (visual only) */}
      <button
        className="absolute top-6 right-6 z-10 bg-background-light/80 dark:bg-background-dark/80 rounded-full p-2 shadow-lg transition"
        onClick={() => setDarkMode((d) => !d)}
        aria-label="Toggle light/dark mode"
        type="button"
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Animated project count */}
      <motion.div
        className="text-center text-lg font-semibold text-primary-400 mb-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {projectCount} Project{projectCount !== 1 ? 's' : ''}
        </motion.span>
      </motion.div>
      
      {/* Filter bar */}
      <motion.div 
        className="flex flex-wrap justify-center gap-4 mb-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {categories.map((category) => (
          <motion.button
            key={category.id}
            className={`px-4 py-2 rounded-full text-sm ${
              activeFilter === category.id
                ? 'bg-primary-500 text-white shadow-neon'
                : 'bg-background-light/80 text-neutral-400 hover:text-neutral-200 border border-neutral-700/50'
            } transition-all duration-300`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveFilter(category.id)}
            onMouseEnter={onLinkHover}
            onMouseLeave={onLinkLeave}
            data-magnetic="true"
          >
            {category.name}
          </motion.button>
        ))}
      </motion.div>
      
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeFilter}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          exit={{ opacity: 0 }}
        >
          {filteredProjects.map((project, idx) => (
            <motion.div 
              key={project.id}
              className="glass-card group overflow-hidden relative rounded-2xl transition-all duration-500 hover:shadow-[0_12px_64px_0_rgba(99,102,241,0.3)]"
              variants={itemVariants}
              whileHover={{ scale: 1.03, rotateZ: 1 }}
              whileTap={{ scale: 0.98 }}
              style={{
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15), 0 1.5px 8px 0 rgba(99,102,241,0.08)'
              }}
            >
              {/* Floating badge */}
              {project.badge && (
                <motion.div
                  className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold shadow-lg
                    ${project.badge === 'New' ? 'bg-green-500/90 text-white animate-pulse' : ''}
                    ${project.badge === 'Featured' ? 'bg-yellow-400/90 text-black animate-bounce' : ''}
                  `}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 + idx * 0.05 }}
                >
                  {project.badge}
                </motion.div>
              )}
              <div className="relative overflow-hidden h-64">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 shadow-md group-hover:shadow-xl"
                  style={{
                    filter: 'brightness(0.95) saturate(1.1) blur(0.2px)'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.categories.map(cat => {
                      const category = categories.find(c => c.id === cat);
                      return (
                        <span 
                          key={cat} 
                          className="text-xs bg-primary-500/20 text-primary-300 px-2 py-1 rounded-full"
                        >
                          {category?.name.replace(' Projects', '')}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-neutral-400 mb-4 line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="text-xs bg-background-dark/80 text-neutral-400 px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between">
                  <motion.a
                    href={project.demoUrl}
                    className="inline-flex items-center text-primary-500 hover:text-primary-400"
                    whileHover={{ x: 2, scale: 1.02 }}
                    onMouseEnter={onLinkHover}
                    onMouseLeave={onLinkLeave}
                    data-magnetic="true"
                  >
                    <span className="mr-1">Demo</span>
                    <ExternalLink size={14} />
                  </motion.a>
                  <motion.a
                    href={project.githubUrl}
                    className="inline-flex items-center text-neutral-400 hover:text-neutral-200"
                    whileHover={{ x: 2, scale: 1.02 }}
                    onMouseEnter={onLinkHover}
                    onMouseLeave={onLinkLeave}
                    data-magnetic="true"
                  >
                    <span className="mr-1">Code</span>
                    <Github size={14} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      
      {/* Enhance decorative background glow for projects section */}
      <div className="absolute top-1/3 -left-1/3 w-1/2 h-1/2 bg-primary-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      {/* Floating background shapes */}
      <motion.div
        className="absolute -top-10 right-10 w-32 h-32 bg-gradient-to-br from-primary-400/30 to-primary-700/10 rounded-full blur-2xl pointer-events-none"
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-secondary-400/30 to-primary-500/10 rounded-full blur-2xl pointer-events-none"
        animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
    </section>
  );
};

export default Projects;