import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiHome, FiUser, FiCpu, FiFolder, FiBookOpen, FiMail } from 'react-icons/fi';

const NAV_LINKS = [
  { name: 'Home', href: 'home', icon: FiHome },
  { name: 'About', href: 'about', icon: FiUser },
  { name: 'Skills', href: 'skills', icon: FiCpu },
  { name: 'Projects', href: 'projects', icon: FiFolder },
  { name: 'Education', href: 'education', icon: FiBookOpen },
  { name: 'Contact', href: 'contact', icon: FiMail },
];

const LOGO_NAME = 'HARINI';

const menuVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 30, staggerChildren: 0.07, delayChildren: 0.1 },
  },
  exit: { x: '100%', opacity: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

const linkVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 + i * 0.06, type: 'spring', stiffness: 250, damping: 20 },
  }),
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const navLinks = NAV_LINKS;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const sections = navLinks.map((link) => link.href);
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 110 && rect.bottom >= 110) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const isActive = (href) => href === activeSection;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'bg-navy/95 backdrop-blur-md border-border shadow-[0_8px_30px_rgba(0,0,0,0.25)]'
            : 'bg-navy/90 backdrop-blur-md border-border/60'
        }`}
      >
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <button
              type="button"
              className="cursor-pointer flex items-center gap-2 transition-opacity hover:opacity-90"
              onClick={() => scrollToSection('home')}
              aria-label="Go to home"
            >
              <span className="font-display font-bold text-coral text-[24px] tracking-tight">
                {LOGO_NAME}
              </span>
            </button>

            <div className="hidden md:flex items-center gap-7 ml-auto">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.button
                    key={link.name}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => scrollToSection(link.href)}
                    className={`relative flex items-center gap-1.5 px-1 py-1 font-display text-[13px] font-medium transition-colors duration-200 ${
                      isActive(link.href)
                        ? 'text-coral'
                        : 'text-white hover:text-coral'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{link.name}</span>
                    {isActive(link.href) && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-coral"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="w-9 h-9 flex items-center justify-center rounded-full text-text-secondary hover:text-coral hover:bg-navy-secondary/70 transition-colors"
                aria-label="Open menu"
              >
                <FiMenu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-sm md:hidden"
            />
            <motion.nav
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-50 w-[280px] bg-navy border-l border-border md:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-6 py-5 border-b border-border">
                  <span className="font-display font-bold text-coral text-[24px] tracking-tight">
                    {LOGO_NAME}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="w-9 h-9 flex items-center justify-center rounded-full text-text-secondary hover:text-coral hover:bg-navy-secondary/70 transition-colors"
                    aria-label="Close menu"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-6">
                  <motion.ul
                    variants={{
                      hidden: { opacity: 0 },
                      visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
                    }}
                    initial="hidden"
                    animate="visible"
                    className="space-y-1"
                  >
                    {navLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <motion.li key={link.name} variants={linkVariants} custom={0}>
                          <button
                            type="button"
                            onClick={() => scrollToSection(link.href)}
                            className={`relative flex w-full items-center gap-3 px-4 py-2.5 text-left rounded-xl font-display transition-colors duration-200 ${
                              isActive(link.href)
                                ? 'bg-navy-secondary/70 text-coral'
                                : 'text-white hover:text-coral hover:bg-navy-secondary/40'
                            }`}
                          >
                            <Icon
                              className={`w-5 h-5 ${
                                isActive(link.href) ? 'text-coral' : 'text-text-secondary'
                              }`}
                            />
                            <span className="text-sm font-medium">{link.name}</span>
                          </button>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
