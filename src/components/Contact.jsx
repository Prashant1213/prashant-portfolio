import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: 'text-electric-400',
      bgColor: 'from-electric-500/20 to-blue-600/20',
      isPlaceholder: personalInfo.email.includes('example.com'),
      isCustomIcon: false,
    },
    {
      icon: LinkedinIcon,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: personalInfo.linkedIn,
      color: 'text-blue-400',
      bgColor: 'from-blue-500/20 to-indigo-600/20',
      isPlaceholder: personalInfo.linkedIn.includes('your-profile'),
      isCustomIcon: true,
    },
    {
      icon: GithubIcon,
      label: 'GitHub',
      value: 'github.com/Prashant1213',
      href: personalInfo.github,
      color: 'text-slate-300',
      bgColor: 'from-gray-600/20 to-gray-700/20',
      isPlaceholder: false,
      isCustomIcon: true,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null,
      color: 'text-emerald-400',
      bgColor: 'from-emerald-500/20 to-teal-600/20',
      isPlaceholder: false,
      isCustomIcon: false,
    },
  ];

  return (
    <section id="contact" className="relative z-10">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            I&apos;m currently open to opportunities as a Java Developer, Backend Developer, or Full Stack Developer. Feel free to reach out!
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-10 text-center mb-10"
          >
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-electric-500/20 to-violet-500/20 flex items-center justify-center mx-auto mb-6 border border-white/10">
              <Send size={32} className="text-electric-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Let&apos;s Work Together
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-lg mx-auto mb-8">
              Whether you have a project idea, a job opportunity, or just want to connect — I&apos;d love to hear from you. I&apos;m always open to discussing new opportunities and collaborations.
            </p>
            {!contactMethods[0].isPlaceholder ? (
              <a href={`mailto:${personalInfo.email}`} className="btn-primary">
                <Mail size={18} />
                Send an Email
              </a>
            ) : (
              <p className="text-xs text-slate-600 italic">
                📧 Email address placeholder — update in portfolioData.js
              </p>
            )}
          </motion.div>

          {/* Contact methods grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactMethods.map((method, i) => {
              const Wrapper = method.href ? 'a' : 'div';
              const linkProps = method.href
                ? {
                    href: method.href,
                    target: method.href.startsWith('http') ? '_blank' : undefined,
                    rel: method.href.startsWith('http') ? 'noopener noreferrer' : undefined,
                  }
                : {};

              return (
                <motion.div
                  key={method.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <Wrapper
                    {...linkProps}
                    className={`glass-card-light p-5 flex items-center gap-4 no-underline block ${
                      method.href ? 'hover:border-white/15 cursor-pointer' : ''
                    } transition-all duration-200`}
                    aria-label={method.href ? `${method.label}: ${method.value}` : undefined}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${method.bgColor} flex items-center justify-center shrink-0 border border-white/5`}>
                      {method.isCustomIcon ? (
                        <method.icon size={22} className={method.color} />
                      ) : (
                        <method.icon size={22} className={method.color} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 font-medium mb-0.5">
                        {method.label}
                      </p>
                      <p className={`text-sm font-medium truncate ${
                        method.isPlaceholder ? 'text-slate-600 italic' : 'text-slate-200'
                      }`}>
                        {method.isPlaceholder ? `${method.value} (placeholder)` : method.value}
                      </p>
                    </div>
                  </Wrapper>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
