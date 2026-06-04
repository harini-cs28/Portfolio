import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiDownload, HiArrowNarrowRight } from 'react-icons/hi';
import { FiGithub, FiLinkedin, FiCode } from 'react-icons/fi';

const Hero = () => {
  const [particles, setParticles] = useState([]);

  // Generate particles
  useEffect(() => {
    const newParticles = Array.from({ length: 40 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  const handleDownloadResume = () => {
    const resumeUrl = '/resume.pdf';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Harini_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Typing Animation Component
  const TypingText = () => {
    const words = ["Java", "Spring Boot", "React.js", "MongoDB"];
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);

    useEffect(() => {
      if (subIndex === words[index].length + 1 && !reverse) {
        setReverse(true);
        return;
      }
      if (subIndex === 0 && reverse) {
        setReverse(false);
        setIndex((prev) => (prev + 1) % words.length);
        return;
      }
      const timeout = setTimeout(() => {
        setSubIndex((prev) => prev + (reverse ? -1 : 1));
      }, 150);
      return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, words]);

    return (
      <span className="text-[#22D3EE] border-r-2 border-[#22D3EE] pr-1 font-medium">
        {words[index].substring(0, subIndex)}
      </span>
    );
  };

  // Animation variants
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

  const leftContentVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20,
        duration: 0.6,
      },
    },
  };

  const rightContentVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20,
        duration: 0.6,
        delay: 0.2,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 20,
        delay: 0.3,
      },
    },
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.98 },
  };

  const socialVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.6,
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
    hover: {
      y: -3,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-black overflow-hidden"
      style={{ scrollMarginTop: '80px' }}
    >
      {/* Particle Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((part, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A855F7]"
            style={{
              left: `${part.x}%`,
              top: `${part.y}%`,
              width: part.size,
              height: part.size,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0, 0.6, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: part.duration,
              repeat: Infinity,
              delay: part.delay,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-[#22D3EE]/15 to-[#A855F7]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#A855F7]/15 to-[#22D3EE]/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-[#22D3EE]/8 to-[#A855F7]/8 rounded-full blur-[100px]" />
        
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle, #22D3EE 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full py-20 md:py-28">
          
          {/* LEFT COLUMN - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 order-2 lg:order-1"
          >
            {/* Status Badge - Gradient text */}
            <motion.div variants={leftContentVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111111]/80 backdrop-blur-sm border border-[#22D3EE]/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22D3EE]"></span>
                </span>
                <span className="text-xs font-medium tracking-wide uppercase font-mono bg-gradient-to-r from-[#22D3EE] to-[#A855F7] bg-clip-text text-transparent">
                  FULLSTACK DEVELOPER
                </span>
              </div>
            </motion.div>

            {/* Name - Larger with subtle gradient */}
            <motion.div variants={leftContentVariants}>
              <h1 className="font-heading text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[1.05]">
                <span className="bg-gradient-to-r from-white via-gray-200 to-[#22D3EE] bg-clip-text text-transparent">
                  HARINI
                </span>
              </h1>
            </motion.div>

            {/* Role - Larger with gradient */}
            <motion.div variants={leftContentVariants}>
              <p className="font-heading text-xl md:text-2xl lg:text-3xl font-medium">
                <span className="bg-gradient-to-r from-[#22D3EE] to-[#A855F7] bg-clip-text text-transparent">
                  Java Full Stack Developer
                </span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.div variants={leftContentVariants}>
              <p className="font-body text-gray-400 text-base md:text-lg leading-relaxed max-w-lg">
                B.E. Computer Science student at Sri Eshwar College of Engineering — 
                building full-stack web apps with{" "}
                <TypingText />
              </p>
            </motion.div>

            {/* Stats Section - Larger numbers */}
            <motion.div variants={leftContentVariants} className="flex gap-10 pt-4">
              <div>
                <p className="font-heading text-[#22D3EE] text-4xl md:text-5xl font-bold">5+</p>
                <p className="font-mono text-gray-500 text-xs uppercase tracking-wider mt-1">PROJECTS</p>
              </div>
              <div className="w-px h-14 bg-gradient-to-b from-[#22D3EE]/50 to-transparent" />
              <div>
                <p className="font-heading text-[#22D3EE] text-4xl md:text-5xl font-bold">3+</p>
                <p className="font-mono text-gray-500 text-xs uppercase tracking-wider mt-1">YEARS</p>
              </div>
              <div className="w-px h-14 bg-gradient-to-b from-[#22D3EE]/50 to-transparent" />
              <div>
                <p className="font-heading text-[#22D3EE] text-4xl md:text-5xl font-bold">10+</p>
                <p className="font-mono text-gray-500 text-xs uppercase tracking-wider mt-1">TECH</p>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div variants={leftContentVariants} className="flex flex-wrap gap-4 pt-4">
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                onClick={scrollToProjects}
                className="group px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#22D3EE] to-[#A855F7] hover:shadow-lg hover:shadow-[#22D3EE]/30 transition-all duration-300 flex items-center gap-2 text-sm tracking-wide font-body"
              >
                <span>View Projects</span>
                <HiArrowNarrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
              
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                onClick={handleDownloadResume}
                className="px-8 py-3.5 rounded-full font-semibold text-white border border-[#22D3EE]/50 bg-[#111111]/50 backdrop-blur-sm hover:bg-[#1A1A1A] hover:border-[#22D3EE] transition-all duration-300 flex items-center gap-2 text-sm tracking-wide font-body"
              >
                <HiDownload className="w-4 h-4" />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN - Profile Image & Social Links */}
          <motion.div
            variants={rightContentVariants}
            initial="hidden"
            animate="visible"
            className="order-1 lg:order-2 flex flex-col items-center justify-center space-y-6"
          >
            {/* Profile Image - Static Gradient Border */}
            <motion.div
              variants={imageVariants}
              animate="float"
              className="relative"
            >
              {/* Glowing rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A855F7] blur-2xl opacity-40 animate-pulse" />
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#22D3EE]/20 to-[#A855F7]/20 blur-xl" />
              
              {/* Static Gradient Border */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#A855F7] to-[#22D3EE] p-1 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D]">
                  <img 
                    src="/image.jpeg"
                    alt="Harini - Java Full Stack Developer"
                    className="w-full h-full object-cover rounded-full object-[center_30%]"
                    onError={(e) => {
                      e.target.src = `https://placehold.co/500x500/1A1A1A/22D3EE?text=Harini`;
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Social Links - Gradient border on hover */}
            <motion.div
              variants={socialVariants}
              whileHover="hover"
              className="flex gap-4 px-6 py-3 rounded-full bg-[#111111]/60 backdrop-blur-md border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 transition-all duration-300"
            >
              <motion.a
                href="https://github.com/harini-cs28"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full bg-[#1A1A1A] border border-[#27272A] flex items-center justify-center hover:border-[#22D3EE] hover:bg-gradient-to-br hover:from-[#22D3EE]/10 hover:to-[#A855F7]/10 transition-all duration-300 group"
              >
                <FiGithub className="w-4 h-4 text-gray-400 group-hover:text-[#22D3EE] transition-colors" />
              </motion.a>
              
              <motion.a
                href="https://linkedin.com/in/harini-chandrasekar-5b4242331"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full bg-[#1A1A1A] border border-[#27272A] flex items-center justify-center hover:border-[#22D3EE] hover:bg-gradient-to-br hover:from-[#22D3EE]/10 hover:to-[#A855F7]/10 transition-all duration-300 group"
              >
                <FiLinkedin className="w-4 h-4 text-gray-400 group-hover:text-[#22D3EE] transition-colors" />
              </motion.a>
              
              <motion.a
                href="https://leetcode.com/u/harinichandrasekar_07/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full bg-[#1A1A1A] border border-[#27272A] flex items-center justify-center hover:border-[#22D3EE] hover:bg-gradient-to-br hover:from-[#22D3EE]/10 hover:to-[#A855F7]/10 transition-all duration-300 group"
              >
                <FiCode className="w-4 h-4 text-gray-400 group-hover:text-[#22D3EE] transition-colors" />
              </motion.a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-gray-600 text-xs font-mono text-center font-body"
            >
              Connect with me
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-gray-600 text-[10px] tracking-widest font-medium font-mono">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-0.5 h-5 bg-gradient-to-b from-[#22D3EE] to-[#A855F7] rounded-full"
        />
      </motion.div>
    </section>
  );
};

export default Hero;