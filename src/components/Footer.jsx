import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiCode, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const socialLinks = [
    { name: "GitHub", icon: FiGithub, url: "https://github.com/harini-cs28" },
    { name: "LinkedIn", icon: FiLinkedin, url: "https://linkedin.com/in/harini-chandrasekar-5b4242331" },
    { name: "LeetCode", icon: FiCode, url: "https://leetcode.com/u/harinichandrasekar_07/" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-black pt-8 pb-6">
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-4">
          
          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full bg-[#111111] border border-[#27272A] flex items-center justify-center hover:border-[#22D3EE] transition-all duration-300"
              >
                <social.icon className="w-4 h-4 text-gray-400 hover:text-[#22D3EE] transition-colors" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-inter text-gray-500 text-xs text-center">
            © 2026 Harini. All Rights Reserved.
          </p>

          {/* Built with */}
          <p className="font-inter text-gray-600 text-[10px] text-center">
            Built with React.js • Tailwind CSS • Framer Motion
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        whileHover={{ y: -3, scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A855F7] shadow-lg shadow-[#22D3EE]/25 flex items-center justify-center"
      >
        <FiArrowUp className="w-4 h-4 text-white" />
      </motion.button>
    </footer>
  );
};

export default Footer;