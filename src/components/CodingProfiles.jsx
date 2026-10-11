import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Code2 } from 'lucide-react';
import { GithubIcon } from './icons';
import { codingProfilesData } from '../data/portfolioData';

export default function CodingProfiles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const renderIcon = (iconName, size, className) => {
    if (iconName === 'Github') return <GithubIcon size={size} className={className} />;
    if (iconName === 'Code2') return <Code2 size={size} className={className} />;
    return null;
  };

  return (
    <section id="coding-profiles" className="relative z-10">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Coding Profiles</h2>
          <p className="section-subtitle">
            Find me on these platforms where I practice and share code.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {codingProfilesData.map((profile, i) => (
            <motion.a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="glass-card p-8 group hover:border-white/15 transition-all duration-300 no-underline block"
              aria-label={`Visit ${profile.platform} profile`}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${profile.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {renderIcon(profile.icon, 28, 'text-white')}
              </div>

              {/* Platform name */}
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                {profile.platform}
                <ExternalLink size={16} className="text-slate-500 group-hover:text-electric-400 transition-colors" />
              </h3>

              {/* Description */}
              <p className="text-sm text-slate-400 leading-relaxed">
                {profile.description}
              </p>

              {/* URL */}
              <p className="text-xs text-slate-600 mt-4 font-mono truncate group-hover:text-slate-400 transition-colors">
                {profile.url}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
