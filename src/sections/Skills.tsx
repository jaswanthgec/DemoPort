import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Brain, Database, Code } from 'lucide-react';

const Skills = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  
  const skillCategories = [
    {
      category: "Data Science",
      icon: <Database className="text-blue-500" size={24} />,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: "Python", proficiency: 95 },
        { name: "Machine Learning", proficiency: 90 },
        { name: "ML Modeling", proficiency: 85 },
        { name: "Data Visualization", proficiency: 95 }
      ]
    },
    {
      category: "Artificial Intelligence",
      icon: <Brain className="text-purple-500" size={24} />,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: "Prompt Engineering", proficiency: 95 },
        { name: "AI Tools Usage", proficiency: 85 },
        { name: "Notebook LLM", proficiency: 80 },
        { name: "Scikit-learn", proficiency: 90 },
        { name: "TensorFlow", proficiency: 90 }
      ]
    },
    {
      category: "Full Stack",
      icon: <Code className="text-green-500" size={24} />,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: "Java", proficiency: 90 },
        { name: "DB & SQL", proficiency: 95 },
        { name: "DSA", proficiency: 80 },
        { name: "HTML, CSS, JS", proficiency: 85 },
        { name: "OS & CN", proficiency: 90 }
      ]
    }
  ];
  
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
  
  // Generate random coordinates for the skill constellation
  const generateRandomPosition = () => {
    return {
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (1.5 - 0.5) + 0.5
    };
  };
  
  // Generate star nodes for the constellation background
  const starNodes = Array(50).fill(0).map((_, i) => {
    const pos = generateRandomPosition();
    return (
      <div 
        key={`star-${i}`}
        className="absolute rounded-full bg-primary-500"
        style={{ 
          left: `${pos.x}%`, 
          top: `${pos.y}%`, 
          width: `${pos.size}px`,
          height: `${pos.size}px`,
          opacity: Math.random() * 0.5 + 0.1
        }}
      />
    );
  });

  return (
    <section id="skills" ref={ref} className="section relative">
      <SectionHeading 
        title="Skills & Expertise"
        subtitle="A comprehensive overview of my technical proficiencies and capabilities."
      />
      
      <div className="relative min-h-[500px]">
        {/* Constellation background */}
        <div className="absolute inset-0 opacity-30">
          {starNodes}
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={category.category}
              className="relative group"
              variants={itemVariants}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
              
              <div className="relative p-6 md:p-8 rounded-xl border border-neutral-800/50 backdrop-blur-sm bg-white/[0.02] group-hover:border-primary-500/20 transition-all duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-primary-500/20 to-primary-500/5 border border-primary-500/20">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-100">
                    {category.category}
                  </h3>
                </div>
                
                <div className="space-y-5">
                  {category.skills.map((skill, index) => (
                    <motion.div 
                      key={skill.name}
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ delay: index * 0.1 + categoryIndex * 0.2 }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-neutral-200 font-medium">{skill.name}</span>
                        <span className="text-primary-400 text-sm font-medium">{skill.proficiency}%</span>
                      </div>
                      <div className="h-1.5 bg-neutral-800/50 rounded-full overflow-hidden backdrop-blur-sm">
                        <motion.div 
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.proficiency}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Enhanced background effects */}
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-r from-primary-500/5 to-blue-500/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-r from-purple-500/5 to-pink-500/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial from-transparent to-background-dark/20 pointer-events-none" />
    </section>
  );
};

export default Skills;