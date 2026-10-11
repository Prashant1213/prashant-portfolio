import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="relative z-10">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Academic background and qualifications.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {educationData.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 group hover:border-white/15 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row items-start gap-6">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-600/20 flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap size={30} className="text-violet-400" />
                </div>

                <div className="flex-1">
                  {/* Degree */}
                  <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="text-electric-400 font-medium text-sm mb-1">
                    {edu.institution}
                  </p>
                  <p className="text-slate-500 text-sm mb-5">{edu.year}</p>

                  {/* CGPA highlight */}
                  <div className="inline-flex items-center gap-3 glass-card-light px-5 py-3 mb-6">
                    <Award size={22} className="text-amber-400" />
                    <div>
                      <p className="text-xs text-slate-500 font-medium">CGPA</p>
                      <p className="text-2xl font-black text-gradient">{edu.cgpa}</p>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-3">
                    {edu.highlights.map((highlight, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4 + j * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <BookOpen size={16} className="text-indigo-400 shrink-0" />
                        <span className="text-sm text-slate-300">{highlight}</span>
                      </motion.div>
                    ))}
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
