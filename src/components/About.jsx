import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, MapPin, GraduationCap, Target } from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolioData';

function useScrollReveal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  return { ref, isInView };
}

export default function About() {
  const { ref, isInView } = useScrollReveal();

  const highlights = [
    {
      icon: GraduationCap,
      label: 'Education',
      value: 'B.Tech CSE',
    },
    {
      icon: Target,
      label: 'CGPA',
      value: '9.59',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
    },
    {
      icon: User,
      label: 'Focus',
      value: 'Java Development',
    },
  ];

  return (
    <section id="about" className="relative z-10">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{aboutData.title}</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-electric-500 to-violet-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-8">
              {/* Profile image */}
              <div className="w-44 h-44 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-electric-500/20 to-violet-500/20 border border-white/10 flex items-center justify-center overflow-hidden shadow-xl shadow-electric-500/10 group">
                {personalInfo.profileImage ? (
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="text-5xl font-bold text-gradient">
                    {personalInfo.initials}
                  </div>
                )}
              </div>
              <h3 className="text-xl font-bold text-white text-center mb-2">
                {personalInfo.name}
              </h3>
              <p className="text-sm text-slate-400 text-center mb-6">
                {personalInfo.profession}
              </p>

              {/* Highlight stats */}
              <div className="grid grid-cols-2 gap-3">
                {highlights.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="glass-card-light p-3 text-center"
                  >
                    <item.icon size={18} className="text-electric-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-500 mb-0.5">{item.label}</p>
                    <p className="text-sm font-semibold text-white">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* About text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3 space-y-6"
          >
            {aboutData.paragraphs.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15 }}
                className="text-slate-300 leading-relaxed text-base"
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Mission card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="glass-card-light p-6 mt-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-electric-500/20 to-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Target size={20} className="text-electric-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Career Goal</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    To contribute as a Java Developer, Backend Developer, or Java Full Stack
                    Developer — building robust, scalable, and meaningful software solutions.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
