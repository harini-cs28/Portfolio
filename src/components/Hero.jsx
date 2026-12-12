import { useRef, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const PORTRAIT_URL = '/images/harini-portrait.png';
const EMAIL_URL = 'mailto:harinichandrasekar07@gmail.com';

const ROLE_TEXT = 'Java Full Stack Developer';

const DESCRIPTION =
  'Computer Science student and aspiring Java Full Stack Developer who enjoys turning ideas into practical applications — building clean, reliable software that solves real problems.';

const SOCIALS = [
  { name: 'GitHub', url: 'https://github.com/harini-cs28', icon: FiGithub },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/harini-chandrasekar-5b4242331', icon: FiLinkedin },
  { name: 'Email', url: EMAIL_URL, icon: FiMail },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 20 },
  },
};

const fadeUpDelayed = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.15, type: 'spring', stiffness: 100, damping: 20 },
  },
};

const fadeUpLater = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.28, type: 'spring', stiffness: 100, damping: 20 },
  },
};

const socialItem = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.7 + i * 0.1, type: 'spring', stiffness: 150, damping: 18 },
  }),
};

const buttonItem = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.5 + i * 0.12, type: 'spring', stiffness: 150, damping: 18 },
  }),
};

const portraitVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.35, type: 'spring', stiffness: 90, damping: 18 },
  },
};

function useTypewriter(phrase, { typingSpeed = 85, deletingSpeed = 50, pauseMs = 1800, enabled = true } = {}) {
  const [text, setText] = useState(enabled ? '' : phrase);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setText(phrase);
      return undefined;
    }

    const doneTyping = text === phrase;
    const doneDeleting = text === '';

    let delay = isDeleting ? deletingSpeed : typingSpeed;
    if (doneTyping && !isDeleting) delay = pauseMs;
    if (doneDeleting && isDeleting) delay = 400;

    const timer = setTimeout(() => {
      if (!isDeleting && !doneTyping) {
        setText(phrase.slice(0, text.length + 1));
        return;
      }
      if (!isDeleting && doneTyping) {
        setIsDeleting(true);
        return;
      }
      if (isDeleting && !doneDeleting) {
        setText(phrase.slice(0, text.length - 1));
        return;
      }
      setIsDeleting(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, phrase, typingSpeed, deletingSpeed, pauseMs, enabled]);

  return text;
}

export default function Hero() {
  const reduced = useReducedMotion();
  const canvasRef = useRef(null);
  const [particleCount, setParticleCount] = useState(55);
  const typedRole = useTypewriter(ROLE_TEXT, { enabled: !reduced });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width;
    let height;
    let particles = [];
    let animationId;

    const resize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    if (reduced) {
      setParticleCount(12);
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 1.8 + 0.8;
        this.alpha = Math.random() * 0.45 + 0.15;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 93, 105, ${this.alpha})`;
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };
    initParticles();

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(240, 93, 105, ${0.18 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      connectParticles();
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [reduced, particleCount]);

  const staticIfReduced = (variants) =>
    reduced ? { visible: { opacity: 1, y: 0 } } : variants;

  const PortraitImage = ({ className }) => (
    <img
      src={PORTRAIT_URL}
      alt="Portrait of Harini"
      className={className}
      loading="eager"
      decoding="async"
      draggable={false}
    />
  );

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-navy pt-20"
      style={{ scrollMarginTop: '80px' }}
    >
      <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
      <div className="absolute inset-0 bg-[#1E2436]/35 pointer-events-none" />

      <div className="relative z-20 mx-auto flex w-full max-w-7xl min-h-[calc(100vh-5rem)] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid w-full min-h-[calc(100vh-5rem)] grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-6 lg:gap-4 xl:gap-6">
          {/* Left — content */}
          <div className="relative z-30 flex w-full max-w-[600px] flex-col justify-center gap-5 py-10 sm:py-12 mx-auto lg:mx-0 lg:py-8">
            <motion.span
              variants={staticIfReduced(fadeUp)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="section-eyebrow"
            >
              HELLO!
            </motion.span>

            <motion.h1
              variants={staticIfReduced(fadeUpDelayed)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="font-display font-bold text-white text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.12] tracking-tight"
            >
              Hello, I&apos;m{' '}
              <span className="text-white">Harini</span>
            </motion.h1>

            {/* Single-line typing designation */}
            <motion.div
              variants={staticIfReduced(fadeUpLater)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="hero-role-line relative w-full max-w-full overflow-hidden"
              aria-label={ROLE_TEXT}
            >
              <span
                className="invisible block whitespace-nowrap font-display font-semibold text-coral text-[clamp(1.05rem,2.4vw,1.85rem)] leading-tight"
                aria-hidden="true"
              >
                {ROLE_TEXT}|
              </span>
              <span className="absolute inset-0 flex items-center whitespace-nowrap font-display font-semibold text-coral text-[clamp(1.05rem,2.4vw,1.85rem)] leading-tight">
                {typedRole}
                <span className="hero-typing-cursor ml-0.5 inline-block text-coral" aria-hidden="true">
                  |
                </span>
              </span>
            </motion.div>

            <motion.p
              variants={staticIfReduced(fadeUpLater)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="font-body text-text-secondary text-[15px] sm:text-base lg:text-lg leading-relaxed max-w-[480px] mt-1"
            >
              {DESCRIPTION}
            </motion.p>

            <motion.div
              variants={staticIfReduced({ hidden: { opacity: 0 }, visible: { opacity: 1 } })}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="flex flex-wrap gap-3 sm:gap-4 mt-3"
            >
              <motion.button
                variants={staticIfReduced(buttonItem)}
                initial="hidden"
                animate="visible"
                custom={0}
                whileHover={reduced ? undefined : { scale: 1.04 }}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="hero-btn-primary btn-primary"
              >
                View Projects
              </motion.button>

              <motion.button
                variants={staticIfReduced(buttonItem)}
                initial="hidden"
                animate="visible"
                custom={1}
                whileHover={reduced ? undefined : { scale: 1.04 }}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="hero-btn-secondary btn-secondary"
              >
                Contact Me
              </motion.button>
            </motion.div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-5">
              {SOCIALS.map((social, i) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    variants={socialItem}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                    whileHover={reduced ? undefined : { y: -3, scale: 1.08 }}
                    whileTap={reduced ? undefined : { scale: 0.92 }}
                    className="hero-social-icon flex h-11 w-11 items-center justify-center rounded-full border border-[#2A3144] bg-[#1E2436]/80 transition-colors duration-200 hover:border-coral/50 hover:bg-coral/20"
                  >
                    <Icon className="pointer-events-none h-5 w-5 text-text-secondary transition-colors duration-200" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Right — large bottom-aligned portrait (desktop / tablet landscape) */}
          <motion.div
            variants={staticIfReduced(portraitVariants)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative z-10 hidden min-h-[420px] w-full lg:flex lg:h-full lg:min-h-0 items-end justify-center xl:justify-center lg:pr-4 xl:pr-8 2xl:pr-14"
          >
            <div className="hero-portrait-glow" aria-hidden="true" />
            <PortraitImage className="relative z-10 block h-auto w-[88%] max-w-[560px] xl:w-[92%] xl:max-w-[620px] 2xl:max-w-[680px] max-h-[calc(100vh-5rem)] object-contain object-bottom select-none pointer-events-none" />
          </motion.div>

          {/* Mobile / small tablet portrait */}
          <motion.div
            variants={staticIfReduced(portraitVariants)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative z-10 flex w-full items-end justify-center pb-0 lg:hidden"
          >
            <div className="hero-portrait-glow hero-portrait-glow--mobile" aria-hidden="true" />
            <PortraitImage className="relative z-10 block h-auto w-[min(78%,340px)] sm:w-[min(70%,400px)] max-h-[55vh] object-contain object-bottom select-none pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
