import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Award, Trophy, MapPin, Users, ChevronLeft, ChevronRight, Building, Rocket, Brain } from 'lucide-react';

// Animation variants shared across components
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { 
      staggerChildren: 0.2,
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0, scale: 0.95 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
      duration: 0.6
    }
  }
};

const carouselVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1]
    }
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1]
    }
  })
};

const buttonVariants = {
  rest: { scale: 1, opacity: 0.7 },
  hover: { scale: 1.1, opacity: 1 },
  tap: { scale: 0.95 }
};

interface ActivitiesProps {
  onLinkHover: () => void;
  onLinkLeave: () => void;
}

interface ActivityCardProps {
  activity: {
    id: string;
    type: string;
    title: string;
    description: string;
    location: string;
    icon: any;
    color: string;
    link: string;
    image?: string;
  };
  onLinkHover: () => void;
  onLinkLeave: () => void;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onLinkHover, onLinkLeave }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const IconComponent = activity.icon;
  
  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      variants={itemVariants}
      className="group relative h-full"
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      onMouseEnter={onLinkHover}
      onMouseLeave={onLinkLeave}
    >
      <a href={activity.link} target="_blank" rel="noopener noreferrer" className="block h-full">
        <div className="relative h-full rounded-xl border border-neutral-800/10 backdrop-blur-sm bg-white/[0.02] overflow-hidden group-hover:border-primary-500/20 transition-all duration-500">
          {activity.image && (
            <motion.div 
              className="relative h-48 overflow-hidden bg-neutral-900/50"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <img
                src={activity.image}
                alt={activity.title}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
                onLoad={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.opacity = '1';
                }}
                style={{ opacity: 0, transition: 'opacity 0.3s' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60" />
            </motion.div>
          )}
          
          <div className="relative p-6 z-10 flex-1 flex flex-col">
            <div className="flex items-start gap-4 h-full">
              <div className="flex-shrink-0">
                <motion.div 
                  className={`p-3 rounded-xl bg-gradient-to-r ${activity.color} shadow-lg backdrop-blur-sm`}
                  whileHover={{ rotate: [0, -5, 5, -3, 3, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <IconComponent className="w-6 h-6 text-white" />
                </motion.div>
              </div>
              
              <div className="flex-1 flex flex-col">
                <motion.h3 
                  className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors relative"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  {activity.title}
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-400 group-hover:w-full transition-all duration-300" />
                </motion.h3>
                
                <p className="text-neutral-300 mb-4 transition-colors duration-300 group-hover:text-neutral-200 flex-grow">
                  {activity.description}
                </p>
                
                <div className="flex flex-wrap gap-4 text-sm mt-auto">
                  <motion.div 
                    className="flex items-center text-neutral-400 group-hover:text-neutral-300"
                    whileHover={{ scale: 1.05, x: 3 }}
                  >
                    <MapPin className="w-4 h-4 mr-1" />
                    {activity.location}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
        </div>
      </a>
    </motion.div>
  );
};

const Activities: React.FC<ActivitiesProps> = ({ onLinkHover, onLinkLeave }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeHackathonIndex, setActiveHackathonIndex] = useState(0);
  const [activeExpoIndex, setActiveExpoIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const hackathons = [
    {
      id: 'srm-hackathon',
      type: 'hackathon',
      title: 'SRM AP University Hackathon',
      description: 'Participated in building a healthcare-focused application aimed at solving real-world problems using technology.',
      location: 'SRM AP University',
      icon: Trophy,
      color: 'from-yellow-500 to-amber-600',
      link: 'https://www.linkedin.com/posts/jaswanthkollipara_srmhackathon-healthcareinnovation-hackathonexperience-activity-7335855326878908416-Q4p5',
      image: 'https://media.licdn.com/dms/image/v2/D5622AQGt0HBQ93B3JA/feedshare-shrink_2048_1536/B56ZcxMxnIHUAs-/0/1748877127869?e=1752105600&v=beta&t=baGZojMwOIltGyLi1E2sTUDpG53Z-6PwfQf_HU94HWE'
    },
    {
      id: 'scalar-hackathon',
      type: 'hackathon',
      title: 'Scalar School of Engineering Hackathon',
      description: 'Developed an innovative AI-powered healthcare solution during this national-level hackathon.',
      location: 'Bengaluru, Karnataka',
      icon: Trophy,
      color: 'from-blue-500 to-indigo-600',
      link: '#',
      image: 'https://github.com/jaswanthgec/Badges/blob/main/img%20scalar.jpg?raw=true'
    },
    {
      id: 'cmr-hackathon',
      type: 'hackathon',
      title: 'CMR IT College Hackathon',
      description: 'Created a machine learning solution for healthcare diagnostics during this hackathon.',
      location: 'Bengaluru, Karnataka',
      icon: Trophy,
      color: 'from-green-500 to-emerald-600',
      link: '#',
      image: 'https://github.com/jaswanthgec/Badges/blob/main/IMG_0083.JPG?raw=true'
    },
    {
      id: 'hitam-hackathon',
      type: 'hackathon',
      title: 'HITAM College Hackathon',
      description: 'Developed an AI-based solution for medical image analysis and diagnosis.',
      location: 'Hyderabad, Telangana',
      icon: Trophy,
      color: 'from-purple-500 to-violet-600',
      link: '#',
      image: 'https://github.com/jaswanthgec/Badges/blob/main/img%20hitam.jpg?raw=true'
    }
  ];

  const projectExpos = [
    {
      id: 'cr-reddy-expo',
      type: 'expo',
      title: 'CR Reddy Project Expo',
      description: 'Showcased MedScript and CipherVision AI projects at this prestigious expo.',
      location: 'Eluru, AP',
      icon: Award,
      color: 'from-rose-500 to-pink-600',
      link: 'https://www.linkedin.com/posts/jaswanthkollipara_ai-medscript-ciphervisionai-activity-7306212016807981056-ZlzD',
      image: 'https://media.licdn.com/dms/image/v2/D5622AQEvTSks2bOhgw/feedshare-shrink_2048_1536/B56ZWThGn.GUAo-/0/1741936685931?e=1752105600&v=beta&t=n6FPuCKwkS4fOvi5KC5p0Sd77f40qmQE15IX7FF-9GI'
    },
    {
      id: 'mvr-expo',
      type: 'expo',
      title: 'MVR College Project Expo',
      description: 'Secured 2nd place with MedScript project at MVR College Project Expo.',
      location: 'Ibrahimpatnam, AP',
      icon: Award,
      color: 'from-cyan-500 to-blue-600',
      link: 'https://www.linkedin.com/posts/jaswanthkollipara_medscript-innovationinaction-studentfounders-activity-7318464473869033472-dpWL',
      image: 'https://github.com/jaswanthgec/Badges/blob/main/img%20mvr.jpeg?raw=true'
    },
    {
      id: 'dhanikula-expo',
      type: 'expo',
      title: 'Dhanikula College Project Expo',
      description: 'Presented MedScript and AI solutions at this technical exhibition.',
      location: 'Ganguru, AP',
      icon: Award,
      color: 'from-teal-500 to-emerald-600',
      link: '#',
      image: 'https://github.com/jaswanthgec/Badges/blob/main/img%20dhanikula1.jpeg?raw=true'
    },
    {
      id: 'vkr-vnb-expo',
      type: 'expo',
      title: 'VKR, VNB College Project Expo',
      description: 'Showcased innovative healthcare solutions and AI projects.',
      location: 'Gudivada, AP',
      icon: Award,
      color: 'from-orange-500 to-amber-600',
      link: 'https://www.linkedin.com/posts/jaswanthkollipara_beneath-the-glow-of-countless-midnight-activity-7304028739426783232-IHAo',
      image: 'https://media.licdn.com/dms/image/v2/D5622AQEpWmd5Y6NeDQ/feedshare-shrink_2048_1536/B56ZV0faTzGUAo-/0/1741416151493?e=1752105600&v=beta&t=CQWRb3aDRUz_OLe7DPGflQVcX84ZI74tBSa5Ai-GGEU'
    },
    {
      id: 'mits-expo',
      type: 'expo',
      title: 'MITS College Project Expo',
      description: 'Demonstrated MedScript and healthcare AI solutions.',
      location: 'Tirupati, AP',
      icon: Award,
      color: 'from-purple-500 to-pink-600',
      link: '#',
      image: 'https://media.licdn.com/dms/image/v2/D5622AQHoLRMSM3e5ow/feedshare-shrink_2048_1536/B56ZXOTg7fGQAo-/0/1742922979345?e=1752105600&v=beta&t=rMCBY9A8C0NKB_WWnfApvv980dtMKF9EoeHUE2mRN5s'
    },
    {
      id: 'vvit-expo',
      type: 'expo',
      title: 'VVIT College Project Expo',
      description: 'Presented innovative healthcare solutions and ML projects.',
      location: 'Guntur, AP',
      icon: Award,
      color: 'from-indigo-500 to-violet-600',
      link: 'https://www.linkedin.com/posts/jaswanthkollipara_innovation-googleio-handwrittenrecognition-activity-7274286611490582528-6v1D',
      image: 'https://media.licdn.com/dms/image/v2/D5622AQHpUr26ATFjkQ/feedshare-shrink_1280/B56ZPN1HdTG8As-/0/1734325074571?e=1752105600&v=beta&t=CmzE7FVs2dusQwVq3RjrnyRDnQuf84MgktuMygbXsUs'
    }
  ];

  const otherActivities = [
    {
      id: 'tata-crucible',
      type: 'quiz',
      title: 'Tata Crucible Quiz Competition',
      description: 'Participated in this prestigious national-level quiz competition at Vivanta by Taj.',
      location: 'Bengaluru, Karnataka',
      icon: Brain,
      color: 'from-blue-500 to-indigo-600',
      link: 'https://www.linkedin.com/posts/jaswanthkollipara_tatacrucible-knowledgeispower-lifelonglearning-activity-7314474432536682496-6oHf',
      image: 'https://media.licdn.com/dms/image/v2/D5622AQEMTtixVgGl8g/feedshare-shrink_2048_1536/B56ZYHQxG9GsAs-/0/1743878560561?e=1752105600&v=beta&t=-rxETvvpkZSmaTQmMIWNpi-YH4NegYs_4_DgyuX-Df4'
    },
    {
      id: 'miracle-visit',
      type: 'company-visit',
      title: 'Miracle Software Systems Visit',
      description: 'Presented MedScript project and discussed healthcare AI solutions at Miracle Software Systems.',
      location: 'Visakhapatnam, AP',
      icon: Building,
      color: 'from-green-500 to-teal-600',
      link: 'https://www.linkedin.com/posts/jaswanthkollipara_medscript-innovationjourney-healthcareai-activity-7300835752303607808-Ewor',
      image: 'https://media.licdn.com/dms/image/v2/D5622AQGi8InAiZBA_A/feedshare-shrink_800/B56ZVHHasdHEAg-/0/1740654882786?e=1752105600&v=beta&t=-U8V-GXkGhfMmtln9LmcQmY-AeGxZkJuI8zboKLOiy4'
    },
    {
      id: 'startup-expo',
      type: 'startup',
      title: 'Avishkar Startup Expo',
      description: 'Showcased JOCO Robot project at SRGEC startup expo, demonstrating innovative IoT solutions.',
      location: 'Gudlavalleru, AP',
      icon: Rocket,
      color: 'from-purple-500 to-pink-600',
      link: 'https://www.linkedin.com/posts/jaswanthkollipara_project-jocorobot-srgec-activity-7193250647490678784-fb3R',
      image: 'https://media.licdn.com/dms/image/v2/D5622AQGgzkrYmNuGPw/feedshare-shrink_800/feedshare-shrink_800/0/1715004595118?e=1752105600&v=beta&t=WauGiQXJTHLqh5ojoo6F8l0FekvKMKbw-PHSMIl-zfg'
    }
  ];

  const handlePrevHackathon = () => {
    setDirection(-1);
    setActiveHackathonIndex((prev) => (prev === 0 ? hackathons.length - 1 : prev - 1));
  };

  const handleNextHackathon = () => {
    setDirection(1);
    setActiveHackathonIndex((prev) => (prev === hackathons.length - 1 ? 0 : prev + 1));
  };

  const handlePrevExpo = () => {
    setDirection(-1);
    setActiveExpoIndex((prev) => (prev === 0 ? projectExpos.length - 1 : prev - 1));
  };

  const handleNextExpo = () => {
    setDirection(1);
    setActiveExpoIndex((prev) => (prev === projectExpos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="activities" ref={ref} className="section relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-16"
      >
        <SectionHeading
          title="Activities & Achievements"
          subtitle="Exploring my journey through competitions, awards, and technical events."
        />
      </motion.div>

      {/* Hackathons Carousel */}
      <div className="mb-24">
        <motion.h3 
          className="text-2xl font-bold text-white mb-8 flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Trophy className="w-6 h-6 mr-2 text-yellow-500" />
          National Hackathons
        </motion.h3>
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeHackathonIndex}
              custom={direction}
              variants={carouselVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
            >
              {[
                hackathons[activeHackathonIndex],
                hackathons[(activeHackathonIndex + 1) % hackathons.length],
              ].map((hackathon) => (
                <ActivityCard
                  key={hackathon.id}
                  activity={hackathon}
                  onLinkHover={onLinkHover}
                  onLinkLeave={onLinkLeave}
                />
              ))}
            </motion.div>
          </AnimatePresence>
          
          <motion.button
            onClick={handlePrevHackathon}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 p-3 rounded-full bg-white/5 backdrop-blur-sm text-white border border-white/10 shadow-lg hover:shadow-xl hover:bg-white/10 transition-all"
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onMouseEnter={onLinkHover}
            onMouseLeave={onLinkLeave}
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          <motion.button
            onClick={handleNextHackathon}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 p-3 rounded-full bg-white/5 backdrop-blur-sm text-white border border-white/10 shadow-lg hover:shadow-xl hover:bg-white/10 transition-all"
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onMouseEnter={onLinkHover}
            onMouseLeave={onLinkLeave}
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>
      </div>

      {/* Project Expos Carousel */}
      <div className="mb-24">
        <motion.h3 
          className="text-2xl font-bold text-white mb-8 flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Award className="w-6 h-6 mr-2 text-blue-500" />
          Project Exhibitions
        </motion.h3>
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeExpoIndex}
              custom={direction}
              variants={carouselVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
            >
              {[
                projectExpos[activeExpoIndex],
                projectExpos[(activeExpoIndex + 1) % projectExpos.length],
              ].map((expo) => (
                <ActivityCard
                  key={expo.id}
                  activity={expo}
                  onLinkHover={onLinkHover}
                  onLinkLeave={onLinkLeave}
                />
              ))}
            </motion.div>
          </AnimatePresence>
          
          <motion.button
            onClick={handlePrevExpo}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 p-3 rounded-full bg-white/5 backdrop-blur-sm text-white border border-white/10 shadow-lg hover:shadow-xl hover:bg-white/10 transition-all"
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onMouseEnter={onLinkHover}
            onMouseLeave={onLinkLeave}
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          <motion.button
            onClick={handleNextExpo}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 p-3 rounded-full bg-white/5 backdrop-blur-sm text-white border border-white/10 shadow-lg hover:shadow-xl hover:bg-white/10 transition-all"
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onMouseEnter={onLinkHover}
            onMouseLeave={onLinkLeave}
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>
      </div>

      {/* Other Activities */}
      <div>
        <motion.h3 
          className="text-2xl font-bold text-white mb-8 flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Users className="w-6 h-6 mr-2 text-purple-500" />
          Other Activities
        </motion.h3>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {otherActivities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onLinkHover={onLinkHover}
              onLinkLeave={onLinkLeave}
            />
          ))}
        </motion.div>
      </div>

      {/* Enhanced background decorative elements */}
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-r from-primary-500/5 to-blue-500/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-r from-purple-500/5 to-pink-500/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial from-transparent to-background-dark/20 pointer-events-none" />
    </section>
  );
};

export default Activities; 