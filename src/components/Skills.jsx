import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Code2, Boxes, Binary, Database, DatabaseZap,
  FileCode2, Paintbrush, Braces, Atom,
  GitBranch, MonitorSmartphone,
} from 'lucide-react';
import { GithubIcon } from './icons';
import { skillsData } from '../data/portfolioData';

const lucideIconMap = {
  Code2, Boxes, Binary, Database, DatabaseZap,
  FileCode2, Paintbrush, Braces, Atom,
  GitBranch, MonitorSmartphone,
};

const categoryColors = {
  Programming: { gradient: 'from-blue-500 to-cyan-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400' },
  Database: { gradient: 'from-emerald-500 to-teal-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400' },
  Frontend: { gradient: 'from-violet-500 to-purple-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', text: 'text-violet-400' },
  Tools: { gradient: 'from-amber-500 to-orange-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400' },
};

function SkillIcon({ iconName, className }) {
  if (iconName === 'Github') return <GithubIcon size={18} className={className} />;
  const LucideIcon = lucideIconMap[iconName];
  if (LucideIcon) return <LucideIcon size={18} className={className} />;
  return null;
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative z-10">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I&apos;ve worked with through academic projects, personal development, and internship experience.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skillsData.map((category, catIdx) => {
            const colors = categoryColors[category.category] || categoryColors.Programming;
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 * catIdx }}
                className="glass-card p-6 group hover:border-white/15 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${colors.gradient}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white">{category.category}</h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + catIdx * 0.1 + skillIdx * 0.08 }}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-colors duration-200"
                    >
                      <SkillIcon iconName={skill.icon} className={colors.text} />
                      <span className="text-sm font-medium text-slate-300">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
