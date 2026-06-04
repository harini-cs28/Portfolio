import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiCode, FiZap } from 'react-icons/fi';

const About = () => {
  const beliefs = [
    {
      icon: FiHeart,
      title: "Purpose-Driven",
      description: "Technology should make life easier, not more complicated",
      color: "#06B6D4"
    },
    {
      icon: FiCode,
      title: "Problem Solver",
      description: "Transforming ideas into meaningful digital experiences",
      color: "#22D3EE"
    },
    {
      icon: FiZap,
      title: "Continuous Learner",
      description: "Solving problems through code, learning along the way",
      color: "#06B6D4"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    }),
    hover: {
      y: -6,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="about"
      className="relative w-full bg-[#0A0A0A] py-24 md:py-32"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#06B6D4]/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div variants={fadeUpVariants} className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#06B6D4]" />
              <span className="text-[#06B6D4] text-xs font-medium tracking-wider uppercase font-satoshi">
                About Me
              </span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#06B6D4]" />
            </div>
            <h2 className="font-clash text-4xl md:text-5xl font-bold text-white tracking-tight">
              My <span className="bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] bg-clip-text text-transparent">Philosophy</span>
            </h2>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="bg-[#111111]/80 backdrop-blur-sm border border-[#27272A] rounded-2xl p-8 md:p-10 shadow-xl">
            <div className="space-y-6 text-center">
              <p className="font-inter text-gray-300 text-lg md:text-xl leading-relaxed">
                "Behind every application I build is a simple belief:{' '}
                <span className="text-[#06B6D4] font-medium">technology should make life easier</span>, 
                not more complicated."
              </p>
              
              <div className="w-16 h-px bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] mx-auto" />
              
              <p className="font-inter text-gray-400 text-base md:text-lg leading-relaxed">
                I enjoy transforming ideas into meaningful digital experiences, solving problems through code, 
                and continuously learning along the way.
              </p>
              
              <p className="font-inter text-gray-400 text-base md:text-lg leading-relaxed">
                For me, development is more than writing code—it's about creating solutions that are 
                reliable, intuitive, and impactful.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {beliefs.map((item, index) => (
            <motion.div
              key={item.title}
              custom={index}
              variants={cardVariants}
              whileHover="hover"
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#06B6D4]/5 to-[#22D3EE]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              
              <div className="relative bg-[#111111] border border-[#27272A] rounded-xl p-6 text-center hover:border-[#06B6D4]/30 transition-all duration-300 h-full">
                <div 
                  className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center mx-auto transition-all duration-300 group-hover:scale-110"
                  style={{ 
                    backgroundColor: `${item.color}15`,
                    color: item.color
                  }}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                
                <h3 className="font-inter font-semibold text-white text-base mb-2 group-hover:text-[#06B6D4] transition-colors">
                  {item.title}
                </h3>
                
                <p className="font-inter text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>

                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] rounded-full group-hover:w-12 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 text-gray-600 text-xs font-mono">
            <span>✦</span>
            <span>developer.drive()</span>
            <span>✦</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;