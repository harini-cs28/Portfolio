import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiBriefcase } from 'react-icons/fi';
import { MdOutlineSchool, MdOutlineMenuBook, MdOutlineStar } from 'react-icons/md';

const educationData = [
  {
    year: '2024 - Present',
    title: 'Bachelor of Engineering in Computer Science',
    institution: 'Sri Eshwar College of Engineering, Coimbatore',
    score: 'CGPA: 7.98',
    note: 'Up to 3rd Semester',
    icon: MdOutlineSchool,
  },
  {
    year: '2023 - 2024',
    title: 'Higher Secondary Education (HSC)',
    institution: 'Velammal Vidhyalaya',
    score: 'Score: 78.5%',
    icon: MdOutlineMenuBook,
  },
  {
    year: '2021 - 2022',
    title: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Amrita Vidyalayam',
    score: 'Score: 89.4%',
    icon: MdOutlineStar,
  },
];

const experienceData = [
  {
    year: '2026',
    title: 'MERN Stack Intern',
    institution: 'Better Tomorrow Institute',
    description:
      'Built a full-stack E-Commerce platform using React.js, Node.js, Express.js, and MongoDB with authentication, product catalog, shopping cart functionality, order processing, and REST API integration.',
    icon: FiBriefcase,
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
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, type: 'spring', stiffness: 100, damping: 16 },
  }),
};

export default function Education() {
  return (
    <section id="education" className="section-shell section-shell--secondary">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full bg-coral/8 blur-[120px]" />
      </div>

      <div className="section-container max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="section-header"
        >
          <motion.div variants={fadeUpVariants} className="space-y-3">
            <p className="section-eyebrow">My Journey</p>
            <h2 className="section-title">
              Education & <span className="accent">Experience</span>
            </h2>
            <div className="section-divider" />
          </motion.div>
        </motion.div>

        {/* Education timeline */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            viewport={{ once: true }}
            className="mb-8 flex items-center gap-3"
          >
            <div className="h-6 w-1 rounded-full bg-coral" />
            <h3 className="font-display text-xl font-semibold text-white">Education</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          </motion.div>

          <div className="relative">
            <div className="absolute left-5 top-2 bottom-2 w-px bg-border hidden md:block" aria-hidden="true" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {educationData.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    custom={idx}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    whileHover={{ y: -5 }}
                    viewport={{ once: true }}
                    className="group relative"
                  >
                    <div className="absolute -left-[3px] top-8 hidden h-3 w-3 rounded-full border-2 border-coral bg-navy md:block lg:hidden" />
                    <div className="cyber-card h-full p-5">
                      <div className="mb-3 flex items-start gap-3">
                        <div className="icon-chip flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="card-title text-[1rem]">{item.title}</h4>
                          <div className="mt-1 flex items-start gap-2">
                            <FiMapPin className="mt-0.5 w-3 h-3 flex-shrink-0 text-text-muted" />
                            <p className="small-text">{item.institution}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mb-3 flex items-center gap-2">
                        <FiCalendar className="w-3 h-3 text-coral" />
                        <span className="font-display text-xs font-medium text-coral">
                          {item.year}
                        </span>
                      </div>

                      <div className="border-t border-border pt-3">
                        <span className="text-sm font-display font-semibold text-coral">
                          {item.score}
                        </span>
                        {item.note && (
                          <span className="ml-2 small-text">{item.note}</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Experience */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-8 flex items-center gap-3"
          >
            <div className="h-6 w-1 rounded-full bg-coral" />
            <h3 className="font-display text-xl font-semibold text-white">Experience</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          </motion.div>

          <div className="grid grid-cols-1 gap-6">
            {experienceData.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  custom={idx}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover={{ y: -4 }}
                  viewport={{ once: true }}
                >
                  <div className="cyber-card p-5 md:p-6">
                    <div className="mb-3 flex items-start gap-3">
                      <div className="icon-chip flex-shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="card-title text-[1.05rem]">{item.title}</h4>
                        <div className="mt-1 flex items-center gap-2">
                          <FiMapPin className="w-3 h-3 text-text-muted" />
                          <p className="small-text">{item.institution}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3 flex items-center gap-2">
                      <FiCalendar className="w-3 h-3 text-coral" />
                      <span className="font-display text-xs font-medium text-coral">
                        {item.year}
                      </span>
                    </div>

                    <p className="body-text text-[0.9rem]">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="small-text inline-flex items-center gap-2">
            <span className="text-coral">✦</span>
            Continuous learning journey
            <span className="text-coral">✦</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
