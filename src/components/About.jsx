import { motion, useReducedMotion } from 'framer-motion';
import { FiMonitor, FiDatabase, FiCpu, FiBriefcase, FiFolder, FiUsers } from 'react-icons/fi';

const ACCENT = '#F15B65';

const expertise = [
  {
    title: 'Full Stack Development',
    technologies: 'Java, Spring Boot, React, Node.js',
    icon: FiMonitor,
  },
  {
    title: 'Backend & Database',
    technologies: 'REST APIs, MySQL, MongoDB, PostgreSQL',
    icon: FiDatabase,
  },
  {
    title: 'AI & Intelligent Systems',
    technologies: 'Python, Machine Learning, FastAPI, AI Integration',
    icon: FiCpu,
  },
];

const highlights = [
  {
    title: 'Internship',
    description: 'Full Stack & Web Development',
    icon: FiBriefcase,
  },
  {
    title: 'Projects',
    description: 'Real-world Application Development',
    icon: FiFolder,
  },
  {
    title: 'Hackathons',
    description: 'Innovation & Teamwork',
    icon: FiUsers,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 20 },
  },
};

const timelineContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.12 },
  },
};

const timelineItem = {
  hidden: { opacity: 0, x: -22 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 110, damping: 18 },
  },
};

const highlightContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const highlightItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 18 },
  },
};

export default function About() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#191D2E] py-20 md:py-28 lg:py-32"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-[18%] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full blur-[130px]"
          style={{ background: `${ACCENT}14` }}
        />
        <div
          className="absolute right-[10%] top-[30%] h-[280px] w-[280px] rounded-full blur-[110px]"
          style={{ background: `${ACCENT}10` }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.43fr_0.57fr] lg:gap-10 xl:gap-14">
          {/* LEFT — Professional expertise timeline */}
          <motion.div
            variants={reduced ? undefined : timelineContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative w-full max-w-md mx-auto lg:mx-0 lg:max-w-none"
          >
            <div
              className="absolute bottom-3 left-[19px] top-3 w-px sm:left-[21px]"
              style={{
                background: `linear-gradient(to bottom, transparent, ${ACCENT}99, ${ACCENT}99, transparent)`,
              }}
              aria-hidden="true"
            />

            <ul className="relative flex flex-col gap-9 sm:gap-10">
              {expertise.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.title}
                    variants={reduced ? undefined : timelineItem}
                    className="group relative flex items-start gap-4 sm:gap-5"
                  >
                    {/* Timeline marker */}
                    <div className="relative z-10 flex flex-shrink-0 items-center justify-center">
                      <span
                        className="absolute h-8 w-8 rounded-full opacity-40 blur-[6px] transition-opacity duration-300 group-hover:opacity-70 sm:h-9 sm:w-9"
                        style={{ background: ACCENT }}
                        aria-hidden="true"
                      />
                      <span
                        className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[#191D2E] transition-shadow duration-300 sm:h-11 sm:w-11"
                        style={{
                          borderColor: ACCENT,
                          boxShadow: `0 0 0 4px ${ACCENT}18`,
                        }}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                          style={{ background: ACCENT }}
                        />
                      </span>
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div
                        className="mb-2.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 sm:h-11 sm:w-11"
                        style={{
                          borderColor: '#30394B',
                          background: '#202638',
                          color: '#F8FAFC',
                        }}
                      >
                        <Icon
                          className="h-[18px] w-[18px] transition-colors duration-300 group-hover:text-[#F15B65]"
                          strokeWidth={1.75}
                        />
                      </div>

                      <h3 className="font-display text-[1.05rem] font-semibold leading-snug text-[#F8FAFC] transition-colors duration-300 group-hover:text-[#F15B65] sm:text-[1.15rem]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 font-body text-[0.84rem] leading-relaxed text-[#B8C0CC] sm:text-[0.9rem]">
                        {item.technologies}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* RIGHT — About Me + highlights */}
          <div className="w-full">
            <motion.div
              variants={reduced ? undefined : fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <h2 className="font-display text-[clamp(1.85rem,3.5vw,2.65rem)] font-bold leading-tight tracking-tight text-[#F8FAFC]">
                About <span style={{ color: ACCENT }}>Me</span>
              </h2>

              <div
                className="mt-3 h-[3px] w-14 rounded-full"
                style={{ background: ACCENT }}
              />

              <div className="mt-6 max-w-xl space-y-4">
                <p className="font-body text-[0.95rem] leading-[1.8] text-[#B8C0CC] sm:text-[1.02rem]">
                  I&apos;m passionate about building{' '}
                  <span className="font-medium text-[#F8FAFC]">practical software solutions</span>{' '}
                  that combine strong{' '}
                  <span style={{ color: ACCENT }} className="font-medium">
                    engineering principles
                  </span>{' '}
                  with{' '}
                  <span style={{ color: ACCENT }} className="font-medium">
                    modern technologies
                  </span>
                  .
                </p>

                <p className="font-body text-[0.95rem] leading-[1.8] text-[#B8C0CC] sm:text-[1.02rem]">
                  I enjoy exploring{' '}
                  <span className="font-medium text-[#F8FAFC]">software architecture</span>,
                  developing{' '}
                  <span style={{ color: ACCENT }} className="font-medium">
                    scalable backend systems
                  </span>
                  , designing intuitive interfaces, and integrating{' '}
                  <span style={{ color: ACCENT }} className="font-medium">
                    intelligent solutions
                  </span>
                  . Through hands-on projects, internships, and collaborative experiences, I
                  continuously work on strengthening my technical and problem-solving abilities.
                </p>
              </div>
            </motion.div>

            {/* Professional highlights */}
            <motion.div
              variants={reduced ? undefined : highlightContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5"
            >
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    variants={reduced ? undefined : highlightItem}
                    whileHover={reduced ? undefined : { y: -4 }}
                    className="group rounded-xl border border-[#30394B] bg-[#202638] p-4 transition-all duration-300 hover:border-[#F15B65]/45 hover:shadow-[0_10px_28px_rgba(241,91,101,0.12)] sm:p-5"
                  >
                    <div
                      className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#30394B] transition-all duration-300 group-hover:scale-105"
                      style={{ background: `${ACCENT}14`, color: ACCENT }}
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display text-[0.98rem] font-semibold text-[#F8FAFC] sm:text-[1.05rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-body text-[0.78rem] leading-relaxed text-[#B8C0CC] sm:text-[0.82rem]">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
