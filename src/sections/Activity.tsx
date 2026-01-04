import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Sun, Moon, ExternalLink } from 'lucide-react';

// Dummy data for activities
const activities = [
  {
    id: 'hackathon',
    title: 'National Hackathon Winner',
    description: 'Won 1st place at the National Hackathon 2024 for developing an AI-powered healthcare solution.',
    date: '2024-03-15',
    link: '#',
    badge: 'New',
  },
  {
    id: 'speaker',
    title: 'Guest Speaker at DevCon',
    description: 'Invited as a guest speaker to discuss advancements in AI and ML at DevCon 2024.',
    date: '2024-02-10',
    link: '#',
    badge: 'Featured',
  },
  {
    id: 'publication',
    title: 'Research Paper Published',
    description: 'Published a research paper on deep learning in the International Journal of AI.',
    date: '2023-12-01',
    link: '#',
  },
  {
    id: 'volunteer',
    title: 'Tech Volunteer',
    description: 'Volunteered as a mentor for coding bootcamps and hackathons.',
    date: '2023-10-20',
    link: '#',
  },
  // ...add more activities as needed...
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

const Activity: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  // Animated activity count
  const activityCount = activities.length;

  // Light/Dark mode toggle (visual only)
  const [darkMode, setDarkMode] = useState(false);

  return (
    <section id="activity" ref={ref} className="section relative">
      {/* Animated Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <SectionHeading 
          title="Activity"
          subtitle="See my latest achievements, awards, and contributions."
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

      {/* Animated activity count */}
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
          {activityCount} Activit{activityCount !== 1 ? 'ies' : 'y'}
        </motion.span>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          exit={{ opacity: 0 }}
        >
          {activities.map((activity, idx) => (
            <motion.div
              key={activity.id}
              className="glass-card group overflow-hidden relative rounded-2xl transition-all duration-500 hover:shadow-[0_12px_64px_0_rgba(99,102,241,0.3)]"
              variants={itemVariants}
              whileHover={{ scale: 1.03, rotateZ: 1 }}
              whileTap={{ scale: 0.98 }}
              style={{
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15), 0 1.5px 8px 0 rgba(99,102,241,0.08)'
              }}
            >
              {/* Floating badge */}
              {activity.badge && (
                <motion.div
                  className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold shadow-lg
                    ${activity.badge === 'New' ? 'bg-green-500/90 text-white animate-pulse' : ''}
                    ${activity.badge === 'Featured' ? 'bg-yellow-400/90 text-black animate-bounce' : ''}
                  `}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 + idx * 0.05 }}
                >
                  {activity.badge}
                </motion.div>
              )}
              <div className="relative overflow-hidden h-48">
                <div
                  className="w-full h-full bg-gradient-to-br from-primary-400/10 to-background-dark/40 flex items-center justify-center"
                  style={{
                    filter: 'blur(0.1px) brightness(0.98)'
                  }}
                >
                  <span className="text-4xl font-bold text-primary-400 opacity-30">
                    {activity.title[0]}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md">{activity.title}</h3>
                  <span className="text-xs text-neutral-300">{activity.date}</span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-neutral-400 mb-4 line-clamp-3">{activity.description}</p>
                <div className="flex justify-end">
                  <motion.a
                    href={activity.link}
                    className="inline-flex items-center text-primary-500 hover:text-primary-400"
                    whileHover={{ x: 2, scale: 1.02 }}
                    data-magnetic="true"
                  >
                    <span className="mr-1">Details</span>
                    <ExternalLink size={14} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Decorative background glow */}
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

export default Activity;
