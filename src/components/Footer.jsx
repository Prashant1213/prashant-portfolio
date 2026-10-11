import { motion } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left — Name + copyright */}
          <div className="text-center sm:text-left">
            <p className="text-white font-semibold text-sm mb-1">
              {personalInfo.name}
            </p>
            <p className="text-xs text-slate-500 flex items-center gap-1 justify-center sm:justify-start">
              © {currentYear} — Built with
              <Heart size={12} className="text-rose-500 inline" />
              and React
            </p>
          </div>

          {/* Center — Social links */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/10"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={personalInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/10"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>

          {/* Right — Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-400 rounded-lg border border-white/10 hover:text-white hover:border-white/20 transition-all duration-200 cursor-pointer bg-transparent"
            aria-label="Scroll to top"
          >
            <ArrowUp size={14} />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
