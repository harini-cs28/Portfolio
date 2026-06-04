import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMail, FiPhone, FiMapPin, FiGithub, 
  FiLinkedin, FiSend, FiCheckCircle, FiAlertCircle,
  FiCode
} from 'react-icons/fi';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // EmailJS Configuration
  const EMAILJS_SERVICE_ID = 'service_iw4l0do';
  const EMAILJS_TEMPLATE_ID = 'template_tttqhrj';
  const EMAILJS_PUBLIC_KEY = 'SQ2_mpAZBkT4opbbh';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      
      setShowSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setShowError(true);
      setTimeout(() => setShowError(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: FiMail,
      title: "Email",
      value: "harinichandrasekar07@gmail.com",
      link: "mailto:harinichandrasekar07@gmail.com",
      color: "#22D3EE"
    },
    {
      icon: FiPhone,
      title: "Phone",
      value: "+91 7845992874",
      link: "tel:+917845992874",
      color: "#A855F7"
    },
    {
      icon: FiMapPin,
      title: "Location",
      value: "Coimbatore, Tamil Nadu, India",
      link: null,
      color: "#22D3EE"
    }
  ];

  const socialLinks = [
    {
      name: "GitHub",
      icon: FiGithub,
      url: "https://github.com/harini-cs28",
      color: "#FFFFFF"
    },
    {
      name: "LinkedIn",
      icon: FiLinkedin,
      url: "https://linkedin.com/in/harini-chandrasekar-5b4242331",
      color: "#0A66C2"
    },
    {
      name: "LeetCode",
      icon: FiCode,
      url: "https://leetcode.com/u/harinichandrasekar_07/",
      color: "#FFA116"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
    hover: {
      y: -5,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    }),
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-black py-24 md:py-32"
      style={{ scrollMarginTop: '80px' }}
    >
      {/* Cyber Cyan Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#22D3EE]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#A855F7]/5 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#22D3EE]/5 rounded-full blur-[100px]" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle, #22D3EE 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div variants={fadeUpVariants} className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
              <span className="text-[#22D3EE] text-xs font-medium tracking-wider uppercase font-satoshi">
                Let's Connect
              </span>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
            </div>
            <h2 className="font-clash text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Get In{' '}
              <span className="bg-gradient-to-r from-[#22D3EE] via-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent animate-gradient">
                Touch
              </span>
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-[#22D3EE] to-[#A855F7] mx-auto" />
            <p className="font-inter text-gray-400 text-base max-w-2xl mx-auto mt-4">
              I'm always open to discussing technology, software development, internships, 
              collaboration opportunities, and innovative projects
            </p>
          </motion.div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Left Column - Contact Information */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover="hover"
            className="bg-[#111111]/40 backdrop-blur-sm border border-[#27272A] rounded-2xl p-6 hover:border-[#22D3EE]/50 transition-all duration-500"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#22D3EE]/0 via-[#22D3EE]/0 to-[#A855F7]/0 rounded-2xl transition-all duration-700 pointer-events-none" />
              
              <h3 className="font-inter font-bold text-white text-xl mb-6">Contact Information</h3>
              
              <div className="space-y-5 mb-8">
                {contactInfo.map((info, idx) => (
                  <motion.div
                    key={info.title}
                    custom={idx}
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <info.icon className="w-5 h-5" style={{ color: info.color }} />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-medium mb-1">{info.title}</p>
                      {info.link ? (
                        <a 
                          href={info.link}
                          className="text-white text-sm hover:text-[#22D3EE] transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white text-sm">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-5 border-t border-[#27272A]">
                <p className="text-gray-500 text-xs font-medium mb-4">Connect with me</p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-xl bg-[#1A1A1A] border border-[#27272A] flex items-center justify-center hover:border-[#22D3EE] group transition-all duration-300"
                    >
                      <social.icon className="w-5 h-5 text-gray-400 group-hover:text-[#22D3EE] transition-colors" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover="hover"
            className="bg-[#111111]/40 backdrop-blur-sm border border-[#27272A] rounded-2xl p-6 hover:border-[#22D3EE]/50 transition-all duration-500"
          >
            <h3 className="font-inter font-bold text-white text-xl mb-6">Send a Message</h3>
            
            {/* Success Toast */}
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 p-3 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 flex items-center gap-2"
              >
                <FiCheckCircle className="w-4 h-4 text-[#10B981]" />
                <p className="text-[#10B981] text-sm">Message sent successfully! I'll get back to you soon.</p>
              </motion.div>
            )}

            {/* Error Toast */}
            {showError && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 p-3 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-center gap-2"
              >
                <FiAlertCircle className="w-4 h-4 text-[#EF4444]" />
                <p className="text-[#EF4444] text-sm">Failed to send message. Please try again.</p>
              </motion.div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm font-medium mb-2 block">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#27272A] text-white text-sm focus:outline-none focus:border-[#22D3EE] transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="text-gray-400 text-sm font-medium mb-2 block">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#27272A] text-white text-sm focus:outline-none focus:border-[#22D3EE] transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="text-gray-400 text-sm font-medium mb-2 block">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#27272A] text-white text-sm focus:outline-none focus:border-[#22D3EE] transition-all duration-300"
                  placeholder="Collaboration Opportunity"
                />
              </div>

              <div>
                <label className="text-gray-400 text-sm font-medium mb-2 block">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] border border-[#27272A] text-white text-sm focus:outline-none focus:border-[#22D3EE] transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSubmitting 
                    ? 'bg-gray-600 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-[#22D3EE] to-[#A855F7] hover:shadow-lg hover:shadow-[#22D3EE]/25'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 text-gray-600 text-xs font-mono">
            <span className="text-[#22D3EE]">✦</span>
            <span>Available for freelance and internship opportunities</span>
            <span className="text-[#22D3EE]">✦</span>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Contact;