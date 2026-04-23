import React from 'react';
import { motion } from 'motion/react';
import { AppWindow, BarChart3, Zap, ArrowUpRight } from 'lucide-react';
import { PageType } from '../types';

interface BentoGridProps {
  setActivePage: (page: PageType) => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ setActivePage }) => {
  return (
    <section id="services" className="py-32 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <span className="text-brand-emerald text-xs font-black uppercase tracking-[0.3em] mb-4 block">Proven Capabilities</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-brand-charcoal">
            Strategic Solutions <br /> For <span className="text-brand-emerald italic">Infinite Growth.</span>
          </h2>
          <p className="text-lg text-brand-slate leading-relaxed font-medium">
            We don't just build software. We engineer digital assets that convert, automate, and dominate your niche.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-6 h-auto md:h-[800px]">
        {/* Main Service Card */}
        <button 
          onClick={() => setActivePage('dev-service')}
          className="md:col-span-8 md:row-span-2 bento-card-vibrant group border-slate-200 text-left cursor-pointer overflow-hidden p-0"
        >
          <div className="flex flex-col h-full p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-emerald/5 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-brand-emerald/10 transition-all duration-500" />
            <div className="z-10 h-full flex flex-col">
              <span className="w-fit px-3 py-1 text-[10px] uppercase tracking-widest bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 rounded-full font-black mb-8">Primary Focus</span>
              <div className="mt-0">
                <h3 className="text-4xl md:text-6xl font-black tracking-tight leading-[0.95] mb-6 text-brand-charcoal group-hover:text-brand-emerald transition-colors">
                  Web & Mobile <br /> App Engineering
                </h3>
                <p className="text-brand-slate leading-relaxed max-w-sm mb-8 text-xl font-medium">
                  We build performance-critical digital products that scale to millions. Mission-critical architectures for the modern web.
                </p>
              </div>
              <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-col">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">Core Tech</div>
                  <div className="flex flex-wrap gap-4 text-xs font-black text-slate-500 opacity-60 uppercase tracking-tighter">
                    <span>NEXT.JS</span>
                    <span>REACT NATIVE</span>
                    <span>NODE.JS</span>
                    <span>GEMINI AI</span>
                  </div>
                </div>
                <ArrowUpRight className="w-8 h-8 text-brand-emerald opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
              </div>
            </div>
          </div>
        </button>

        {/* Automation Card */}
        <div className="md:col-span-4 bento-card group h-full">
          <div className="flex flex-col h-full">
            <div className="w-12 h-12 bg-brand-emerald/20 rounded-xl flex items-center justify-center mb-6">
              <Zap className="text-brand-emerald w-6 h-6" />
            </div>
            <h4 className="font-black text-2xl text-brand-charcoal mb-4">Hyper-Automation</h4>
            <p className="text-sm text-brand-slate font-medium leading-relaxed mb-8">
              Visual chat flows & API clusters for 24/7 customer engagement without the overhead.
            </p>
            <div className="mt-auto pt-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse" />
              <div className="text-[10px] font-black text-brand-emerald uppercase tracking-wider">Systems Live</div>
            </div>
          </div>
        </div>

        {/* SEO Card */}
        <button 
          onClick={() => setActivePage('seo-service')}
          className="md:col-span-4 bento-card group border-slate-200 text-left cursor-pointer h-full"
        >
          <div className="flex flex-col h-full">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
              <BarChart3 className="text-blue-500 w-6 h-6" />
            </div>
            <h4 className="font-black text-2xl text-brand-charcoal mb-2">SEO Architecture</h4>
            <p className="text-sm text-brand-slate font-medium leading-relaxed mb-8">
              Search intent focused content strategy that generates real revenue.
            </p>
            <div className="mt-auto flex items-center justify-between pt-4">
               <div className="flex items-end gap-1 h-8">
                 {[40, 60, 85, 100].map((h, i) => (
                   <div 
                    key={i} 
                    className={`w-3 rounded-t-sm ${i === 3 ? 'bg-brand-emerald' : 'bg-slate-100'}`} 
                    style={{ height: `${h}%` }} 
                   />
                 ))}
               </div>
               <ArrowUpRight className="w-6 h-6 text-brand-emerald opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        </button>
      </div>
    </section>
  );
};
