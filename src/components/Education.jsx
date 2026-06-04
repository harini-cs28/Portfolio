import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiBriefcase } from 'react-icons/fi';
import { MdOutlineSchool, MdOutlineMenuBook, MdOutlineStar } from 'react-icons/md';

const Education = () => {
  const educationData = [
    {
      year: "2024 - Present",
      title: "Bachelor of Engineering in Computer Science",
      institution: "Sri Eshwar College of Engineering, Coimbatore",
      score: "CGPA: 7.98",
      note: "Up to 3rd Semester",
      icon: MdOutlineSchool,
      color: "#22D3EE"
    },
    {
      year: "2023 - 2024",
      title: "Higher Secondary Education (HSC)",
      institution: "Velammal Vidhyalaya",
      score: "Score: 78.5%",
      icon: MdOutlineMenuBook,
      color: "#22D3EE"
    },
    {
      year: "2021 - 2022",
      title: "Secondary School Leaving Certificate (SSLC)",
      institution: "Amrita Vidyalayam",
      score: "Score: 89.4%",
      icon: MdOutlineStar,
      color: "#22D3EE"
    }
  ];

  const experienceData = [
    {
      year: "2026",
      title: "MERN Stack Intern",
      institution: "Better Tomorrow Institute",
      description: "Built a full-stack E-Commerce platform using React.js, Node.js, Express.js, and MongoDB with authentication, product catalog, shopping cart functionality, order processing, and REST API integration.",
      icon: FiBriefcase,
      color: "#A855F7"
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
      y: -5,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="education"
      className="relative w-full bg-black py-24 md:py-32"
      style={{ scrollMarginTop: '80px' }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#22D3EE]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#A855F7]/5 rounded-full blur-[100px]" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle, #22D3EE 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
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
                My Journey
              </span>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
            </div>
            <h2 className="font-clash text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Education &{' '}
              <span className="bg-gradient-to-r from-[#22D3EE] to-[#A855F7] bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-[#22D3EE] to-[#A855F7] mx-auto" />
          </motion.div>
        </motion.div>

        {/* Education Section */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-1 h-6 bg-gradient-to-b from-[#22D3EE] to-[#22D3EE] rounded-full" />
            <h3 className="font-inter font-bold text-white text-xl">Education</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-[#27272A] to-transparent" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {educationData.map((item, idx) => (
              <motion.div
                key={item.title}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-[#111111]/40 backdrop-blur-sm border border-[#27272A] rounded-2xl p-5 hover:border-[#22D3EE]/50 transition-all duration-300 h-full">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[#22D3EE]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-inter font-bold text-white text-base">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <FiMapPin className="w-3 h-3 text-gray-500" />
                        <p className="font-inter text-gray-400 text-xs">
                          {item.institution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <FiCalendar className="w-3 h-3 text-[#22D3EE]" />
                    <span className="font-inter text-[#22D3EE] text-xs font-medium">
                      {item.year}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-[#27272A]">
                    <span className="text-[#22D3EE] text-sm font-semibold">{item.score}</span>
                    {item.note && (
                      <span className="text-gray-500 text-xs ml-2">{item.note}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-1 h-6 bg-gradient-to-b from-[#A855F7] to-[#A855F7] rounded-full" />
            <h3 className="font-inter font-bold text-white text-xl">Experience</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-[#27272A] to-transparent" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experienceData.map((item, idx) => (
              <motion.div
                key={item.title}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
                className="group md:col-span-2"
              >
                <div className="bg-[#111111]/40 backdrop-blur-sm border border-[#27272A] rounded-2xl p-5 hover:border-[#A855F7]/50 transition-all duration-300">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#A855F7]/10 border border-[#A855F7]/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[#A855F7]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-inter font-bold text-white text-base">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <FiMapPin className="w-3 h-3 text-gray-500" />
                        <p className="font-inter text-gray-400 text-xs">
                          {item.institution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <FiCalendar className="w-3 h-3 text-[#A855F7]" />
                    <span className="font-inter text-[#A855F7] text-xs font-medium">
                      {item.year}
                    </span>
                  </div>

                  <p className="font-inter text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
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
            <span>Continuous learning journey</span>
            <span className="text-[#A855F7]">✦</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;