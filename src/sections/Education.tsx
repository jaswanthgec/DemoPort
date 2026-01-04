import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { GraduationCap, Brain, Database, BarChart2, Cloud } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const education = {
    school: 'Seshadri Rao Gudlavalleru Engineering College',
    degree: 'Bachelor in Computer Science',
    specialization: 'Artificial Intelligence & Data Science',
    gpa: '8.6',
    location: 'Gudlavalleru, Andhra Pradesh',
    achievements: [
      'Specialized in AI & Data Science curriculum',
      'Maintained consistent academic performance',
      'Active participant in technical events and hackathons'
    ]
  };

  const certifications = [
    {
      id: 'pega-csa',
      name: 'PEGA CSA System Architect',
      issuer: 'Pega Academy',
      icon: <Brain className="text-blue-500" />,
      url: '#',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'azure-developer',
      name: 'Azure Developer',
      issuer: 'Microsoft',
      icon: <Cloud className="text-cyan-500" />,
      url: '#',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      id: 'ml-python',
      name: 'Machine Learning with Python (TensorFlow)',
      issuer: 'IBM on edX',
      icon: <Brain className="text-purple-500" />,
      url: 'https://courses.edx.org/certificates/93fbd6b8ac9f4bba944c8760b2c97c6d',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'prompt-engineering',
      name: 'Introduction to Prompt Engineering',
      issuer: 'IBM on edX',
      icon: <Brain className="text-indigo-500" />,
      url: 'https://courses.edx.org/certificates/d2f34d64da5e46239f2f9cfa0ee0b2c1',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      id: 'python-pcap',
      name: 'PCAP: Programming with Python (OOPS)',
      issuer: 'CISCO',
      icon: <Database className="text-green-500" />,
      url: 'https://www.mygreatlearning.com/certificate/RFBTDHMM',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'power-bi',
      name: 'Visualizing Data with Power BI',
      issuer: 'DavidsonX on edX',
      icon: <BarChart2 className="text-orange-500" />,
      url: 'https://courses.edx.org/certificates/abaa3578803c4a73a8381839acc0c041',
      color: 'from-orange-500 to-amber-500'
    }
  ];

  return (
    <section id="education" ref={ref} className="section relative overflow-hidden">
      <SectionHeading 
        title="Education & Certifications"
        subtitle="Academic background and professional certifications"
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
        {/* Education Section */}
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative p-6 md:p-8 rounded-xl border border-neutral-800/50 backdrop-blur-sm bg-white/[0.02] group hover:border-primary-500/20 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary-500/20 to-primary-500/5 border border-primary-500/20">
                  <GraduationCap className="text-primary-500" size={24} />
                </div>
                <h3 className="text-xl font-bold text-neutral-100">Education</h3>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-bold text-neutral-200">{education.school}</h4>
                <div className="space-y-2">
                  <p className="text-primary-400">
                    {education.degree} - {education.specialization}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-neutral-400">
                    <span className="text-primary-500">GPA: {education.gpa}</span>
                  </div>
                  <p className="text-neutral-500 text-sm">{education.location}</p>
                </div>
                
                <ul className="space-y-2 text-sm text-neutral-400">
                  {education.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500/50" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div 
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.a 
                key={cert.id}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-6 rounded-xl border border-neutral-800/50 backdrop-blur-sm bg-white/[0.02] hover:border-primary-500/20 transition-all duration-500"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
                
                <div className="relative">
                  <div className={`w-12 h-12 mb-4 rounded-lg bg-gradient-to-r ${cert.color} p-3 shadow-lg`}>
                    {cert.icon}
                  </div>
                  <h4 className="text-lg font-bold text-neutral-200 mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors">
                    {cert.name}
                  </h4>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-primary-400">{cert.issuer}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* Enhanced background effects */}
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-r from-primary-500/5 to-blue-500/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-r from-purple-500/5 to-pink-500/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial from-transparent to-background-dark/20 pointer-events-none" />
    </section>
  );
};

export default Education;