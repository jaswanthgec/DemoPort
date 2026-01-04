import React, { useRef, useState, FormEvent } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Mail, Briefcase, Brain, Database, Microscope, AlertCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ContactProps {
  onInputHover: () => void;
  onInputLeave: () => void;
}

const Contact: React.FC<ContactProps> = ({ onInputHover, onInputLeave }) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Here you would typically send the form data to your backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Reset form status after 3 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 3000);
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const services = [
    {
      id: 'data-science',
      title: 'Data Science Projects',
      icon: <Database className="text-blue-500" size={24} />,
      description: 'End-to-end data science solutions, from data analysis to deployment',
      color: 'from-blue-500/20 to-cyan-500/20'
    },
    {
      id: 'research',
      title: 'Research Works',
      icon: <Microscope className="text-purple-500" size={24} />,
      description: 'Collaboration on research papers and academic projects',
      color: 'from-purple-500/20 to-pink-500/20'
    },
    {
      id: 'ml-modeling',
      title: 'Machine Learning Modeling',
      icon: <Brain className="text-green-500" size={24} />,
      description: 'Custom ML models and AI solutions for your specific needs',
      color: 'from-green-500/20 to-emerald-500/20'
    },
    {
      id: 'freelance',
      title: 'Freelance Projects',
      icon: <Briefcase className="text-amber-500" size={24} />,
      description: 'Available for freelance work and consulting',
      color: 'from-amber-500/20 to-orange-500/20'
    }
  ];

  return (
    <section id="contact" ref={ref} className="py-20 md:py-32 relative">
      <motion.div
        className="max-w-7xl mx-auto px-6 md:px-12"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      >
        <SectionHeading 
          title="Get in Touch" 
          subtitle="Let's collaborate on your next project" 
        />
        
        <div className="mt-12 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Services */}
          <motion.div 
            className="lg:col-span-5 space-y-6"
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 }
            }}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className={`p-6 rounded-2xl bg-gradient-to-r ${service.color} backdrop-blur-sm border border-white/5`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-white/5">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-200">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-400">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="lg:col-span-7"
            variants={{
              hidden: { opacity: 0, x: 20 },
              visible: { opacity: 1, x: 0 }
            }}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Name
                </label>
                <motion.input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onMouseEnter={onInputHover}
                  onMouseLeave={onInputLeave}
                  className={`w-full px-4 py-3 bg-white/5 border ${
                    errors.name ? 'border-error-500' : 'border-white/10'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-neutral-200 placeholder-neutral-500`}
                  placeholder="Your name"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-error-500 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label 
                  htmlFor="email"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Email
                </label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onMouseEnter={onInputHover}
                  onMouseLeave={onInputLeave}
                  className={`w-full px-4 py-3 bg-white/5 border ${
                    errors.email ? 'border-error-500' : 'border-white/10'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-neutral-200 placeholder-neutral-500`}
                  placeholder="your.email@example.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-error-500 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label 
                  htmlFor="message"
                  className="block text-sm font-medium text-neutral-300 mb-2"
                >
                  Message
                </label>
                <motion.textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onMouseEnter={onInputHover}
                  onMouseLeave={onInputLeave}
                  rows={6}
                  className={`w-full px-4 py-3 bg-white/5 border ${
                    errors.message ? 'border-error-500' : 'border-white/10'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-neutral-200 placeholder-neutral-500 resize-none`}
                  placeholder="Your message"
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-error-500 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.message}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                className={`w-full px-6 py-3 rounded-lg font-medium text-white 
                  ${isSubmitting ? 'bg-primary-500/50' : 'bg-primary-500'} 
                  transition-colors duration-200 relative overflow-hidden`}
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={onInputHover}
                onMouseLeave={onInputLeave}
              >
                <span className="relative z-10">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600"
                  initial={false}
                  animate={{
                    scale: isSubmitting ? 1.5 : 1,
                    opacity: isSubmitting ? 0.5 : 0
                  }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>

              {/* Form Status Messages */}
              <AnimatePresence mode="wait">
                {submitStatus === 'success' && (
                  <motion.p
                    className="text-sm text-success-500 flex items-center justify-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <Mail size={14} />
                    Message sent successfully!
                  </motion.p>
                )}
                {submitStatus === 'error' && (
                  <motion.p
                    className="text-sm text-error-500 flex items-center justify-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <AlertCircle size={14} />
                    Failed to send message. Please try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;