import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="relative z-10">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            Professional experience and internships that have shaped my development skills.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experienceData.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="relative"
            >
              {/* Timeline line */}
              <div className="absolute left-8 top-20 bottom-0 w-px bg-gradient-to-b from-electric-500/30 to-transparent" />

              <div className="glass-card p-8 group hover:border-white/15 transition-all duration-300">
                <div className="flex items-start gap-6">
                  {/* Timeline icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-electric-500/20 to-indigo-500/20 flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    <Briefcase size={28} className="text-electric-400" />
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Role */}
                    <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>

                    {/* Company */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4">
                      <span className="flex items-center gap-1.5 text-electric-400 font-medium text-sm">
                        <MapPin size={14} />
                        {exp.organization}
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-500 text-sm">
                        <Calendar size={14} />
                        {exp.period}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">
                      {exp.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="skill-tag text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
