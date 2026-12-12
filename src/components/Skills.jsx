import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
    ],
  },
  {
    title: 'Frontend Development',
    skills: [
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    ],
  },
  {
    title: 'Backend Development',
    skills: [
      { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
      { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
      { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
    ],
  },
  {
    title: 'Cloud & Deployment',
    skills: [
      { name: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
    ],
  },
];

const codingProfiles = [
  {
    platform: 'LeetCode',
    username: 'harinichandrasekar_07',
    url: 'https://leetcode.com/u/harinichandrasekar_07/',
    stats: '147 Solved • 1,411 Rating',
    details: ['91 Easy', '40 Medium', '3 Hard'],
  },
  {
    platform: 'CodeChef',
    username: 'haru_0328',
    url: 'https://www.codechef.com/users/haru_0328',
    stats: '1★ • 8 Contests • 143 Solved',
    details: ['Global Rank: 8601'],
  },
  {
    platform: 'HackerRank',
    username: 'harini_sece',
    url: 'https://www.hackerrank.com/profile/harini_sece',
    stats: 'Problem Solving',
    details: ['Update your stats'],
  },
  {
    platform: 'SkillRack',
    username: 'Profile Active',
    url: 'http://www.skillrack.com/profile/514925/e2c1118dbb627a31d529b2d3595f9738e4c5de3f',
    stats: 'Coding Practice',
    details: ['Daily challenges'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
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
    transition: { delay: i * 0.05, type: 'spring', stiffness: 100, damping: 16 },
  }),
};

export default function Skills() {
  return (
    <section id="skills" className="section-shell section-shell--secondary">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[380px] h-[380px] rounded-full bg-coral/8 blur-[110px]" />
        <div className="absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full bg-coral/6 blur-[100px]" />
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
            <p className="section-eyebrow">Skills & Expertise</p>
            <h2 className="section-title">
              Technologies I <span className="accent">Work With</span>
            </h2>
            <div className="section-divider" />
            <p className="section-subtitle mt-4">
              A curated collection of languages, frameworks, and tools I use to build modern web
              applications
            </p>
          </motion.div>
        </motion.div>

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
              whileHover={{ y: -6 }}
              className="group"
            >
              <div className="cyber-card h-full p-6">
                <div className="mb-5 pb-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-7 rounded-full bg-coral" />
                    <h3 className="card-title text-[1.05rem] group-hover:text-coral transition-colors">
                      {category.title}
                    </h3>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="small-text uppercase tracking-wider text-[0.65rem]">
                      Tech Stack
                    </span>
                    <span className="text-coral text-[0.7rem] font-display font-medium">
                      {category.skills.length} items
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-navy/40 px-3 py-2 text-sm text-text-secondary transition-colors duration-250 hover:border-coral/45 hover:text-white"
                    >
                      <img
                        src={skill.icon}
                        alt=""
                        className="w-5 h-5 object-contain"
                        loading="lazy"
                      />
                      <span className="font-body">{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="text-center mb-8">
            <p className="section-eyebrow">Coding Profiles</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {codingProfiles.map((profile, idx) => (
              <motion.a
                key={profile.platform}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                className="group block"
              >
                <div className="cyber-card h-full p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="card-title text-[1rem] group-hover:text-coral transition-colors">
                      {profile.platform}
                    </h3>
                    <span className="text-coral opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </span>
                  </div>
                  <p className="small-text font-mono text-[0.7rem]">{profile.username}</p>
                  <p className="mt-3 text-coral text-xs font-display font-semibold">
                    {profile.stats}
                  </p>
                  {profile.details && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {profile.details.map((detail) => (
                        <span key={detail} className="small-text text-[0.7rem]">
                          {detail}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-border bg-bg-card/80 px-5 py-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
            </span>
            <p className="body-text text-sm m-0">Actively solving problems on coding platforms</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
