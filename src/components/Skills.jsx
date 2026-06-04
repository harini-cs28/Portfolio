import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "JavaScript", "Python", "C++"]
    },
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"]
    },
    {
      title: "Backend Development",
      skills: ["Spring Boot", "Node.js", "Express.js"]
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "Postman"]
    },
    {
      title: "Cloud & Deployment",
      skills: ["Vercel", "Docker"]
    }
  ];

  // Coding Profiles Data
  const codingProfiles = [
    {
      platform: "LeetCode",
      username: "harinichandrasekar_07",
      url: "https://leetcode.com/u/harinichandrasekar_07/",
      stats: "147 Solved • 1,411 Rating",
      details: ["91 Easy", "40 Medium", "3 Hard"]
    },
    {
      platform: "CodeChef",
      username: "haru_0328",
      url: "https://www.codechef.com/users/haru_0328",
      stats: "1★ • 8 Contests • 143 Solved",
      details: ["Global Rank: 8601"]
    },
    {
      platform: "HackerRank",
      username: "harini_sece",
      url: "https://www.hackerrank.com/profile/harini_sece",
      stats: "Problem Solving",
      details: ["Update your stats"]
    },
    {
      platform: "SkillRack",
      username: "Profile Active",
      url: "http://www.skillrack.com/profile/514925/e2c1118dbb627a31d529b2d3595f9738e4c5de3f",
      stats: "Coding Practice",
      details: ["Daily challenges"]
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
        delay: i * 0.05,
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    }),
    hover: {
      y: -8,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 15,
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.03,
        type: 'spring',
        stiffness: 200,
        damping: 20,
      },
    }),
    hover: {
      scale: 1.05,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="skills"
      className="relative w-full bg-black py-24 md:py-32"
      style={{ scrollMarginTop: '80px' }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-[#22D3EE]/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#A855F7]/5 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-[#22D3EE]/5 rounded-full blur-[80px] animate-pulse delay-2000" />
        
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
          className="text-center mb-16 md:mb-20"
        >
          <motion.div variants={fadeUpVariants} className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
              <span className="text-[#22D3EE] text-xs font-medium tracking-wider uppercase font-satoshi">
                Skills & Expertise
              </span>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
            </div>
            <h2 className="font-clash text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Technologies I{' '}
              <span className="bg-gradient-to-r from-[#22D3EE] to-[#A855F7] bg-clip-text text-transparent animate-gradient">
                Work With
              </span>
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-[#22D3EE] to-[#A855F7] mx-auto" />
            <p className="font-inter text-gray-400 text-base max-w-2xl mx-auto mt-4">
              A curated collection of languages, frameworks, and tools I use to build modern web applications
            </p>
          </motion.div>
        </motion.div>

        {/* Skills Grid - No Background Colors */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              custom={categoryIndex}
              variants={cardVariants}
              whileHover="hover"
              className="group"
            >
              <div className="relative bg-transparent border border-[#27272A] rounded-2xl p-6 hover:border-[#22D3EE]/50 transition-all duration-500 h-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#22D3EE]/0 via-[#22D3EE]/0 to-[#A855F7]/0 group-hover:from-[#22D3EE]/5 group-hover:via-[#22D3EE]/5 group-hover:to-[#A855F7]/5 transition-all duration-700" />
                
                <div className="relative mb-6 pb-4 border-b border-[#27272A] group-hover:border-[#22D3EE]/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-1 h-8 bg-gradient-to-b from-[#22D3EE] to-[#A855F7] rounded-full" />
                    <h3 className="font-inter font-bold text-white text-lg group-hover:text-[#22D3EE] transition-colors">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex-1 h-px bg-gradient-to-r from-[#27272A] to-transparent" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] opacity-50 group-hover:opacity-100 transition-opacity" />
                    <div className="flex-1 h-px bg-gradient-to-l from-[#27272A] to-transparent" />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono text-gray-600 uppercase tracking-wider">
                      Tech Stack
                    </span>
                    <span className="text-[10px] font-mono text-[#22D3EE]">
                      {category.skills.length} items
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        custom={skillIndex}
                        variants={skillVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover="hover"
                        className="relative group/skill"
                      >
                        <span className="relative px-4 py-2 rounded-xl bg-transparent border border-[#27272A] text-gray-300 text-sm font-medium hover:text-[#22D3EE] hover:border-[#22D3EE]/50 transition-all duration-300 cursor-default block overflow-hidden">
                          <span className="absolute inset-0 bg-gradient-to-r from-[#22D3EE]/0 via-[#22D3EE]/10 to-[#A855F7]/0 translate-x-[-100%] group-hover/skill:translate-x-[100%] transition-transform duration-500" />
                          <span className="relative z-10">{skill}</span>
                        </span>
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#22D3EE]/20 to-[#A855F7]/20 border border-[#22D3EE]/30 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-[10px] font-bold text-[#22D3EE]">✓</span>
                  </div>
                </div>

                <div className="absolute bottom-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#22D3EE]/30 rounded-br-2xl" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Coding Profiles Section - No Background Colors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
            <span className="text-[#22D3EE] text-xs font-medium tracking-wider uppercase font-satoshi">
              Coding Profiles
            </span>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {codingProfiles.map((profile, idx) => (
              <motion.a
                key={profile.platform}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.02 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative bg-transparent border border-[#27272A] rounded-2xl p-5 hover:border-[#22D3EE]/50 transition-all duration-500 h-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#22D3EE]/0 via-[#22D3EE]/0 to-[#A855F7]/0 group-hover:from-[#22D3EE]/5 group-hover:via-[#22D3EE]/5 group-hover:to-[#A855F7]/5 transition-all duration-700" />
                  
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-inter font-bold text-white text-base group-hover:text-[#22D3EE] transition-colors">
                        {profile.platform}
                      </h3>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[#22D3EE] text-sm">→</span>
                      </div>
                    </div>
                    
                    <p className="font-mono text-gray-400 text-[10px] mt-0.5">
                      {profile.username}
                    </p>
                    
                    <div className="mt-3">
                      <span className="text-[#22D3EE] text-xs font-semibold">
                        {profile.stats}
                      </span>
                    </div>
                    
                    {profile.details && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {profile.details.map((detail, i) => (
                          <span key={i} className="text-gray-500 text-[10px]">
                            {detail}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#22D3EE]/20 to-[#A855F7]/20 border border-[#22D3EE]/30 flex items-center justify-center backdrop-blur-sm">
                      <span className="text-[10px] font-bold text-[#22D3EE]">✓</span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#22D3EE]/30 rounded-br-2xl" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-[#111111]/30 backdrop-blur-sm border border-[#27272A]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22D3EE]"></span>
            </span>
            <p className="font-inter text-gray-400 text-sm">
              Actively solving problems on coding platforms
            </p>
            <div className="w-px h-4 bg-[#27272A]" />
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="w-1 h-1 rounded-full bg-[#22D3EE]"
                />
              ))}
            </div>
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

export default Skills;