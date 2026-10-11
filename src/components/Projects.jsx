import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Mic, Sprout, Smartphone, UtensilsCrossed, HeartHandshake, Users } from 'lucide-react';
import { GithubIcon } from './icons';
import { projectsData } from '../data/portfolioData';

const iconMap = { Mic, Sprout, Smartphone, UtensilsCrossed, HeartHandshake, Users };

const cardGradients = [
  'from-electric-500/20 to-blue-600/20',
  'from-emerald-500/20 to-teal-600/20',
  'from-violet-500/20 to-purple-600/20',
  'from-amber-500/20 to-orange-600/20',
];

const iconColors = [
  'text-electric-400',
  'text-emerald-400',
  'text-violet-400',
  'text-amber-400',
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="relative z-10">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            A selection of projects I&apos;ve worked on — from full-stack web applications to mobile apps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projectsData.map((project, i) => {
            const IconComp = iconMap[project.icon];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 * i }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="glass-card p-6 group hover:border-white/15 transition-all duration-300 flex flex-col"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cardGradients[i % cardGradients.length]} flex items-center justify-center mb-5 border border-white/5 group-hover:scale-110 transition-transform duration-300`}>
                  {IconComp && <IconComp size={26} className={iconColors[i % iconColors.length]} />}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-electric-400 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="skill-tag text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 rounded-lg border border-white/10 hover:border-electric-400/40 hover:text-electric-400 transition-all duration-200 no-underline"
                    aria-label={`${project.title} — View on GitHub`}
                  >
                    <GithubIcon size={16} />
                    GitHub
                  </a>
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-electric-500 to-indigo-500 hover:shadow-lg hover:shadow-electric-500/20 transition-all duration-200 no-underline"
                      aria-label={`${project.title} — Live Demo`}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
