import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiHome, FiUser, FiCpu, FiFolder, FiBookOpen, FiMail } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', href: 'home', icon: FiHome },
    { name: 'About', href: 'about', icon: FiUser },
    { name: 'Skills', href: 'skills', icon: FiCpu },
    { name: 'Projects', href: 'projects', icon: FiFolder },
    { name: 'Education', href: 'education', icon: FiBookOpen },
    { name: 'Contact', href: 'contact', icon: FiMail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = navLinks.map(link => link.href);
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 20,
        delay: 0.2
      }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.05,
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    })
  };

  const mobileMenuVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.07,
        delayChildren: 0.1
      }
    },
    exit: { 
      x: "100%", 
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  const mobileLinkVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    }
  };

  return (
    <>
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={navbarVariants}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2' : 'py-4'
        }`}
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={`relative rounded-2xl backdrop-blur-xl transition-all duration-500 ${
            scrolled 
              ? 'bg-black/80 border border-[#22D3EE]/20 shadow-lg shadow-[#22D3EE]/5' 
              : 'bg-black/60 border border-[#22D3EE]/10 shadow-md'
          }`}>
            
            {/* Animated gradient border on hover */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-[#22D3EE]/20 via-[#A855F7]/20 to-[#22D3EE]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="relative flex items-center justify-between px-5 py-3 md:px-6 md:py-4">
              {/* Logo / Name Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="cursor-pointer group"
                onClick={() => scrollToSection('home')}
              >
                <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white via-gray-200 to-[#22D3EE] bg-clip-text text-transparent transition-all duration-300 group-hover:to-[#A855F7]">
                  Harini
                </span>
                <div className="h-0.5 w-0 bg-gradient-to-r from-[#22D3EE] to-[#A855F7] transition-all duration-300 group-hover:w-full" />
              </motion.div>

              {/* Desktop Navigation Links */}
              <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
                {navLinks.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <motion.button
                      key={link.name}
                      custom={i}
                      initial="hidden"
                      animate="visible"
                      variants={linkVariants}
                      onClick={() => scrollToSection(link.href)}
                      className="relative px-4 py-2 text-sm lg:text-base font-medium transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-1.5">
                        <Icon className={`w-3.5 h-3.5 transition-colors duration-300 ${
                          activeSection === link.href
                            ? 'text-[#22D3EE]'
                            : 'text-gray-500 group-hover:text-[#22D3EE]'
                        }`} />
                        <span className={`relative z-10 transition-colors duration-300 ${
                          activeSection === link.href
                            ? 'text-[#22D3EE]'
                            : 'text-gray-300 group-hover:text-[#22D3EE]'
                        }`}>
                          {link.name}
                        </span>
                      </div>
                      
                      {/* Animated underline */}
                      <motion.span
                        className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#22D3EE] to-[#A855F7] rounded-full ${
                          activeSection === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                        animate={{
                          width: activeSection === link.href ? '100%' : '0%'
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      />
                      
                      {/* Active section indicator dot */}
                      {activeSection === link.href && (
                        <motion.span
                          layoutId="activeDot"
                          className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full bg-[#22D3EE] shadow-[0_0_6px_#22D3EE]"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden relative z-50 p-2 rounded-lg text-gray-300 hover:text-[#22D3EE] hover:bg-white/5 transition-all duration-300 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm md:hidden"
            />
            
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-40 w-72 bg-gradient-to-b from-[#0A0A0A] to-[#0D0D0D] backdrop-blur-xl border-l border-[#22D3EE]/20 shadow-2xl md:hidden"
            >
              <div className="flex flex-col pt-20 pb-8 px-6 h-full">
                {/* Mobile menu header */}
                <div className="mb-8 pb-4 border-b border-[#22D3EE]/20">
                  <span className="text-2xl font-bold bg-gradient-to-r from-white to-[#22D3EE] bg-clip-text text-transparent">
                    Harini
                  </span>
                  <p className="text-xs text-gray-500 mt-1">Java Full Stack Developer</p>
                </div>
                
                {/* Mobile navigation links */}
                <div className="flex flex-col space-y-1">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <motion.button
                        key={link.name}
                        variants={mobileLinkVariants}
                        onClick={() => scrollToSection(link.href)}
                        className={`relative px-4 py-3 rounded-xl text-left font-medium transition-all duration-300 flex items-center gap-3 ${
                          activeSection === link.href
                            ? 'bg-gradient-to-r from-[#22D3EE]/10 to-[#A855F7]/10 text-[#22D3EE] border border-[#22D3EE]/30'
                            : 'text-gray-400 hover:text-[#22D3EE] hover:bg-white/5'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${
                          activeSection === link.href ? 'text-[#22D3EE]' : 'text-gray-500'
                        }`} />
                        <span className="relative z-10">{link.name}</span>
                        {activeSection === link.href && (
                          <motion.span
                            layoutId="mobileActiveDot"
                            className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0.5 h-6 bg-gradient-to-b from-[#22D3EE] to-[#A855F7] rounded-full"
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Mobile footer */}
                <div className="mt-auto pt-6">
                  <div className="flex justify-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#22D3EE] animate-pulse" />
                    <div className="w-1 h-1 rounded-full bg-[#A855F7] animate-pulse delay-300" />
                    <div className="w-1 h-1 rounded-full bg-[#22D3EE] animate-pulse delay-700" />
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;