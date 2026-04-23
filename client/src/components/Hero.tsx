import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Typewriter } from './Typewriter';

interface HeroProps {
  handleCTAClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ handleCTAClick }) => {
  return (
    <section className="relative pt-40 pb-20 md:pt-60 md:pb-40 overflow-hidden bg-gradient-to-b from-emerald-50/50 to-brand-bg">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand-emerald/10 blur-[140px] rounded-full -z-10 animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-blue-400/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass-vibrant px-4 py-2 rounded-full mb-8"
        >
          <div className="w-2 h-2 bg-brand-emerald rounded-full animate-pulse" />
          <span className="text-xs font-black tracking-widest uppercase text-brand-emerald">
            Open for Strategic Partnerships
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-8xl font-black tracking-tight leading-[1.1] mb-12 text-brand-charcoal"
        >
          Engineering The <br className="hidden md:block" /> 
          <span className="inline-flex flex-wrap justify-center gap-x-4">
            Future of <Typewriter texts={["Conversion", "Automation", "Engagement", "Authority"]} />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-brand-slate max-w-2xl mx-auto mb-16 font-medium leading-relaxed"
        >
          High-performance digital engineering for modern brands. We specialize in custom web architecture, AI automation, and strategic SEO frameworks designed for dominance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button
            onClick={handleCTAClick}
            className="group bg-brand-emerald text-white px-10 py-5 rounded-2xl font-black text-xl shadow-[0_20px_40px_rgba(80,200,120,0.3)] hover:shadow-[0_25px_50px_rgba(80,200,120,0.4)] hover:-translate-y-1 transition-all active:scale-95 w-full md:w-auto cursor-pointer flex items-center justify-center gap-2"
          >
            Get Strategy Audit
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => {
              const services = document.getElementById('services');
              services?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-brand-charcoal border border-slate-200 px-10 py-5 rounded-2xl font-black text-xl hover:bg-slate-50 shadow-sm transition-all w-full md:w-auto cursor-pointer"
          >
            View Work
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {[
            { label: 'Engineering Depth', value: 'High' },
            { label: 'API Integrations', value: 'Custom' },
            { label: 'System Uptime', value: '99.9%' },
            { label: 'Growth Focused', value: 'Always' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-2xl md:text-3xl font-black text-brand-emerald mb-1 uppercase">
                {stat.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-slate">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
