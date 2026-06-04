import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiCheckCircle, FiClock, FiExternalLink } from 'react-icons/fi';
import { MdOutlineWatchLater, MdOutlineShoppingCart, MdOutlineAnalytics, MdOutlineMonitor, MdOutlineReceipt } from 'react-icons/md';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "OTTTracker",
      image: "/src/assets/projects/otttracker.png",
      status: "Completed",
      statusIcon: FiCheckCircle,
      statusColor: "#10B981",
      techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      description: "Full-stack OTT platform to manage watchlists, track subscriptions, and centralize streaming content across multiple platforms.",
      features: ["Watchlist", "Subscriptions", "Reviews", "Auth", "Admin Panel"],
      github: "https://github.com/harini-cs28/OTT-Tracker-Frontend.git",
      live: "https://ott-tracker-demo.vercel.app",
      icon: MdOutlineWatchLater
    },
    {
      id: 2,
      title: "UrbanStyle E-Commerce",
      image: "/src/assets/projects/urbanstyle.png",
      status: "Completed",
      statusIcon: FiCheckCircle,
      statusColor: "#10B981",
      techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      description: "Responsive e-commerce platform for fashion products with cart management, order processing, and admin dashboard.",
      features: ["Products", "Cart", "Auth", "Orders", "Admin Panel"],
      github: "https://github.com/harini-cs28/E-commerce-frontend.git",
      live: "https://urbanstyle-demo.vercel.app",
      icon: MdOutlineShoppingCart
    },
    {
      id: 3,
      title: "Failure Foresight Board",
      image: "/src/assets/projects/failure-foresight.png",
      status: "Ongoing",
      statusIcon: FiClock,
      statusColor: "#F59E0B",
      techStack: ["React.js", "Node.js", "Python", "Scikit-learn", "MongoDB"],
      description: "AI-powered predictive maintenance platform that forecasts machine failures and visualizes risks with heatmaps.",
      features: ["Predictions", "Dashboard", "Heatmaps", "Alerts"],
      github: "https://github.com/harini-cs28/failure-foresight",
      icon: MdOutlineAnalytics
    },
    {
      id: 4,
      title: "Smart Website Change Detection",
      image: "/src/assets/projects/website-monitor.png",
      status: "Completed",
      statusIcon: FiCheckCircle,
      statusColor: "#10B981",
      techStack: ["Python", "Beautiful Soup", "Requests", "SMTP"],
      description: "Python-based monitoring system that detects website changes and sends real-time email notifications.",
      features: ["Monitoring", "Change Detection", "Email Alerts", "Multi-site"],
      github: "https://github.com/harini-cs28/website-monitor",
      icon: MdOutlineMonitor
    },
    {
      id: 5,
      title: "Expense Split Tracker",
      image: "/src/assets/projects/expense-tracker.png",
      status: "Completed",
      statusIcon: FiCheckCircle,
      statusColor: "#10B981",
      techStack: ["Java", "Spring Boot", "Hibernate", "MySQL", "REST APIs"],
      description: "Real-time expense management system that automates cost splitting, tracks balances, and maintains transparent records.",
      features: ["Split Expenses", "Balances", "Groups", "Settlements"],
      github: "https://github.com/harini-cs28/expense-tracker",
      icon: MdOutlineReceipt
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
      y: -8,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="projects"
      className="relative w-full bg-black py-24 md:py-32"
      style={{ scrollMarginTop: '80px' }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#22D3EE]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#A855F7]/5 rounded-full blur-[120px]" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#22D3EE]/5 rounded-full blur-[100px]" />
        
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
                My Work
              </span>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
            </div>
            <h2 className="font-clash text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Featured{' '}
              <span className="bg-gradient-to-r from-[#22D3EE] via-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent animate-gradient">
                Projects
              </span>
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-[#22D3EE] to-[#A855F7] mx-auto" />
            <p className="font-inter text-gray-400 text-base max-w-2xl mx-auto mt-4">
              A showcase of projects demonstrating my expertise in full-stack development, AI solutions, 
              and modern web technologies
            </p>
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projects.map((project, index) => {
            const StatusIcon = project.statusIcon;
            const ProjectIcon = project.icon;
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                custom={index}
                whileHover="hover"
                className="group"
              >
                <div className="relative bg-transparent border border-[#27272A] rounded-2xl overflow-hidden hover:border-[#22D3EE]/50 transition-all duration-500 h-full flex flex-col">
                  
                  {/* Image Section with Zoom Effect */}
                  <div className="relative overflow-hidden h-48 bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                    <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-[#22D3EE]/30">
                      <StatusIcon className="w-3 h-3" style={{ color: project.statusColor }} />
                      <span className="text-[10px] font-medium text-white">{project.status}</span>
                    </div>
                    <div className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm border border-[#22D3EE]/30 flex items-center justify-center">
                      <ProjectIcon className="w-3.5 h-3.5 text-[#22D3EE]" />
                    </div>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = `https://placehold.co/600x400/1A1A1A/22D3EE?text=${project.title}`;
                      }}
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-5 flex-1 flex flex-col">
                    {/* Title with Live Link */}
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-inter font-bold text-white text-lg group-hover:text-[#22D3EE] transition-colors">
                        {project.title}
                      </h3>
                      {project.live && (
                        <a 
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-[#22D3EE] transition-colors"
                        >
                          <FiExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded-md bg-transparent border border-[#27272A] text-[#22D3EE] text-[9px] font-medium">
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2 py-0.5 rounded-md bg-transparent border border-[#27272A] text-gray-500 text-[9px] font-medium">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-xs leading-relaxed mb-3 flex-1">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.features.slice(0, 3).map((feature) => (
                        <span key={feature} className="px-1.5 py-0.5 rounded-md bg-[#22D3EE]/10 border border-[#22D3EE]/20 text-[#22D3EE] text-[8px]">
                          {feature}
                        </span>
                      ))}
                      {project.features.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded-md bg-transparent border border-[#27272A] text-gray-500 text-[8px]">
                          +{project.features.length - 3}
                        </span>
                      )}
                    </div>

                    {/* GitHub Button */}
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg bg-transparent border border-[#22D3EE]/30 hover:border-[#22D3EE] transition-all duration-300 group/btn"
                    >
                      <FiGithub className="w-3.5 h-3.5 text-[#22D3EE]" />
                      <span className="font-inter text-xs font-medium text-white">GitHub</span>
                    </motion.a>
                  </div>

                  {/* Hover Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#22D3EE]/0 via-[#22D3EE]/0 to-[#A855F7]/0 group-hover:from-[#22D3EE]/5 group-hover:via-[#22D3EE]/5 group-hover:to-[#A855F7]/5 transition-all duration-700 pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Note with GitHub Profile Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 text-gray-600 text-xs font-mono">
            <span className="text-[#22D3EE]">✦</span>
            <span>More projects available on</span>
            <a 
              href="https://github.com/harini-cs28" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#22D3EE] hover:text-[#A855F7] transition-colors font-medium"
            >
              GitHub
            </a>
            <span className="text-[#A855F7]">✦</span>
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

export default Projects;