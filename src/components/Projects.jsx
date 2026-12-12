import { motion } from 'framer-motion';
import { FiGithub, FiCheckCircle, FiClock, FiExternalLink } from 'react-icons/fi';
import {
  MdOutlineWatchLater,
  MdOutlineShoppingCart,
  MdOutlineAnalytics,
  MdOutlineMonitor,
  MdOutlineReceipt,
} from 'react-icons/md';

import otttrackerImg from '../assets/projects/otttracker.png';
import urbanstyleImg from '../assets/projects/urbanstyle.png';
import failureForesightImg from '../assets/projects/failure-foresight.png';
import websiteMonitorImg from '../assets/projects/website-monitor.png';
import expenseTrackerImg from '../assets/projects/expense-tracker.png';

const projects = [
  {
    id: 1,
    title: 'OTTTracker',
    image: otttrackerImg,
    status: 'Completed',
    statusIcon: FiCheckCircle,
    statusColor: '#10B981',
    techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'Full-stack OTT platform to manage watchlists, track subscriptions, and centralize streaming content across multiple platforms.',
    features: ['Watchlist', 'Subscriptions', 'Reviews', 'Auth', 'Admin Panel'],
    github: 'https://github.com/harini-cs28/OTT-Tracker-Frontend.git',
    live: 'https://ott-tracker-demo.vercel.app',
    icon: MdOutlineWatchLater,
  },
  {
    id: 2,
    title: 'UrbanStyle E-Commerce',
    image: urbanstyleImg,
    status: 'Completed',
    statusIcon: FiCheckCircle,
    statusColor: '#10B981',
    techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'Responsive e-commerce platform for fashion products with cart management, order processing, and admin dashboard.',
    features: ['Products', 'Cart', 'Auth', 'Orders', 'Admin Panel'],
    github: 'https://github.com/harini-cs28/E-commerce-frontend.git',
    live: 'https://urbanstyle-demo.vercel.app',
    icon: MdOutlineShoppingCart,
  },
  {
    id: 3,
    title: 'Failure Foresight Board',
    image: failureForesightImg,
    status: 'Ongoing',
    statusIcon: FiClock,
    statusColor: '#F59E0B',
    techStack: ['React.js', 'Node.js', 'Python', 'Scikit-learn', 'MongoDB'],
    description:
      'AI-powered predictive maintenance platform that forecasts machine failures and visualizes risks with heatmaps.',
    features: ['Predictions', 'Dashboard', 'Heatmaps', 'Alerts'],
    github: 'https://github.com/harini-cs28/failure-foresight',
    icon: MdOutlineAnalytics,
  },
  {
    id: 4,
    title: 'Smart Website Change Detection',
    image: websiteMonitorImg,
    status: 'Completed',
    statusIcon: FiCheckCircle,
    statusColor: '#10B981',
    techStack: ['Python', 'Beautiful Soup', 'Requests', 'SMTP'],
    description:
      'Python-based monitoring system that detects website changes and sends real-time email notifications.',
    features: ['Monitoring', 'Change Detection', 'Email Alerts', 'Multi-site'],
    github: 'https://github.com/harini-cs28/website-monitor',
    icon: MdOutlineMonitor,
  },
  {
    id: 5,
    title: 'Expense Split Tracker',
    image: expenseTrackerImg,
    status: 'Completed',
    statusIcon: FiCheckCircle,
    statusColor: '#10B981',
    techStack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'REST APIs'],
    description:
      'Real-time expense management system that automates cost splitting, tracks balances, and maintains transparent records.',
    features: ['Split Expenses', 'Balances', 'Groups', 'Settlements'],
    github: 'https://github.com/harini-cs28/expense-tracker',
    icon: MdOutlineReceipt,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 20 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, type: 'spring', stiffness: 100, damping: 16 },
  }),
};

export default function Projects() {
  return (
    <section id="projects" className="section-shell section-shell--primary">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-coral/8 blur-[130px]" />
      </div>

      <div className="section-container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="section-header"
        >
          <motion.div variants={fadeUpVariants} className="space-y-3">
            <p className="section-eyebrow">My Work</p>
            <h2 className="section-title">
              Featured <span className="accent">Projects</span>
            </h2>
            <div className="section-divider" />
            <p className="section-subtitle mt-4">
              A showcase of projects demonstrating my expertise in full-stack development, AI
              solutions, and modern web technologies
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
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
                whileHover={{ y: -8 }}
                className="group h-full"
              >
                <article className="cyber-card flex h-full flex-col overflow-hidden">
                  <div className="relative h-48 overflow-hidden bg-navy-secondary">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#191D2E]/80 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-card/90 px-2.5 py-1 backdrop-blur-sm">
                      <StatusIcon className="w-3 h-3" style={{ color: project.statusColor }} />
                      <span className="text-[0.65rem] font-display font-medium text-text-secondary">
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 z-20 icon-chip !w-7 !h-7">
                      <ProjectIcon className="w-3.5 h-3.5" />
                    </div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="card-title text-[1.1rem] group-hover:text-coral transition-colors">
                        {project.title}
                      </h3>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-muted transition-colors hover:text-coral"
                          aria-label={`${project.title} live demo`}
                        >
                          <FiExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span key={tech} className="cyber-tag">
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="cyber-tag border-border text-text-muted bg-transparent">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>

                    <p className="body-text mb-3 flex-1 text-[0.85rem]">{project.description}</p>

                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.features.slice(0, 3).map((feature) => (
                        <span
                          key={feature}
                          className="rounded-md border border-border px-1.5 py-0.5 text-[0.65rem] text-text-muted"
                        >
                          {feature}
                        </span>
                      ))}
                      {project.features.length > 3 && (
                        <span className="rounded-md border border-border px-1.5 py-0.5 text-[0.65rem] text-text-muted">
                          +{project.features.length - 3}
                        </span>
                      )}
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !rounded-lg !py-2 !text-xs w-full"
                    >
                      <FiGithub className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="small-text inline-flex items-center gap-2">
            <span className="text-coral">✦</span>
            More projects available on
            <a
              href="https://github.com/harini-cs28"
              target="_blank"
              rel="noopener noreferrer"
              className="text-coral font-display font-medium hover:text-coral-hover transition-colors"
            >
              GitHub
            </a>
            <span className="text-coral">✦</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
