import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiCode,
} from 'react-icons/fi';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = 'service_iw4l0do';
const EMAILJS_TEMPLATE_ID = 'template_tttqhrj';
const EMAILJS_PUBLIC_KEY = 'SQ2_mpAZBkT4opbbh';

const contactInfo = [
  {
    icon: FiMail,
    title: 'Email',
    value: 'harinichandrasekar07@gmail.com',
    link: 'mailto:harinichandrasekar07@gmail.com',
  },
  {
    icon: FiPhone,
    title: 'Phone',
    value: '+91 7845992874',
    link: 'tel:+917845992874',
  },
  {
    icon: FiMapPin,
    title: 'Location',
    value: 'Coimbatore, Tamil Nadu, India',
    link: null,
  },
];

const socialLinks = [
  {
    name: 'GitHub',
    icon: FiGithub,
    url: 'https://github.com/harini-cs28',
  },
  {
    name: 'LinkedIn',
    icon: FiLinkedin,
    url: 'https://linkedin.com/in/harini-chandrasekar-5b4242331',
  },
  {
    name: 'LeetCode',
    icon: FiCode,
    url: 'https://leetcode.com/u/harinichandrasekar_07/',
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
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 16 },
  },
};

export default function Contact() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      setShowSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setShowError(true);
      setTimeout(() => setShowError(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-shell section-shell--primary">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[480px] h-[480px] rounded-full bg-coral/8 blur-[130px]" />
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
            <p className="section-eyebrow">Let&apos;s Connect</p>
            <h2 className="section-title">
              Get In <span className="accent">Touch</span>
            </h2>
            <div className="section-divider" />
            <p className="section-subtitle mt-4">
              I&apos;m always open to discussing technology, software development, internships,
              collaboration opportunities, and innovative projects
            </p>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="cyber-card p-6 md:p-7"
          >
            <h3 className="card-title mb-6">Contact Information</h3>

            <div className="mb-8 space-y-5">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.title} className="group flex items-start gap-4">
                    <div className="icon-chip transition-transform duration-250 group-hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="small-text mb-1 font-display font-medium">{info.title}</p>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-sm text-white transition-colors hover:text-coral break-all"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm text-white">{info.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-border pt-5">
              <p className="small-text mb-4 font-display font-medium">Connect with me</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={social.name}
                      className="hero-social-icon flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-navy transition-colors duration-250 hover:border-coral/50 hover:bg-coral/15"
                    >
                      <Icon className="w-5 h-5 text-text-secondary transition-colors" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="cyber-card p-6 md:p-7"
          >
            <h3 className="card-title mb-6">Send a Message</h3>

            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3"
              >
                <FiCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <p className="text-sm text-emerald-300">
                  Message sent successfully! I&apos;ll get back to you soon.
                </p>
              </motion.div>
            )}

            {showError && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 flex items-center gap-2 rounded-xl border border-coral/40 bg-coral/10 p-3"
              >
                <FiAlertCircle className="w-4 h-4 text-coral flex-shrink-0" />
                <p className="text-sm text-coral">Failed to send message. Please try again.</p>
              </motion.div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="form-label">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Collaboration Opportunity"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="form-input resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={isSubmitting ? undefined : { scale: 1.02 }}
                whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                className={`btn-primary w-full !rounded-xl ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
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
            Available for freelance and internship opportunities
            <span className="text-coral">✦</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
