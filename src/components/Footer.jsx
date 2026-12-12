import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiCode } from 'react-icons/fi';

const SOCIAL_LINKS = [
  { name: 'GitHub', icon: FiGithub, url: 'https://github.com/harini-cs28' },
  {
    name: 'LinkedIn',
    icon: FiLinkedin,
    url: 'https://linkedin.com/in/harini-chandrasekar-5b4242331',
  },
  { name: 'LeetCode', icon: FiCode, url: 'https://leetcode.com/u/harinichandrasekar_07/' },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-navy border-t border-border pt-10 pb-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-coral/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-display text-xl font-bold tracking-tight text-white transition-colors hover:text-coral"
          >
            HARINI
          </button>

          <div className="flex gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  whileHover={{ y: -2, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="hero-social-icon flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-card transition-colors duration-250 hover:border-coral/50 hover:bg-coral/15"
                >
                  <Icon className="w-4 h-4 text-text-secondary transition-colors" />
                </motion.a>
              );
            })}
          </div>

          <p className="small-text text-center">© 2026 Harini. All Rights Reserved.</p>
          <p className="text-center text-[0.65rem] text-text-muted">
            Built with React.js • Tailwind CSS • Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
