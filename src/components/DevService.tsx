import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Code2, Smartphone, Globe, ShieldCheck } from 'lucide-react';

interface DevServiceProps {
  onBack: () => void;
  onCTA: () => void;
}

export const DevService: React.FC<DevServiceProps> = ({ onBack, onCTA }) => {
  return (
    <div className="min-h-screen bg-brand-bg pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-brand-slate hover:text-brand-charcoal transition-colors mb-12 font-black uppercase tracking-widest text-xs group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Strategy
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 glass-vibrant px-4 py-2 rounded-full mb-6 border-brand-emerald/20">
            <Code2 className="w-4 h-4 text-brand-emerald" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-emerald">Core Primary Service</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tight text-brand-charcoal leading-[0.9] mb-8">
            High-Velocity <br /> <span className="gradient-text-vibrant">App Engineering.</span>
          </h1>
          <p className="text-xl text-brand-slate font-medium max-w-3xl leading-relaxed">
            We don't just write code; we build digital assets. Our engineering team specializes in performance-critical web and mobile applications that serve as the backbone for modern enterprises.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6 mb-32">
          {[
            { 
              icon: Globe, 
              title: "Custom Web Architectures", 
              desc: "Scalable SaaS platforms built with Next.js, TypeScript, and Node.js. Optimized for speed and security." 
            },
            { 
              icon: Smartphone, 
              title: "Native Mobile Experiences", 
              desc: "Cross-platform excellence using React Native. High-performance apps for iOS and Android from a single codebase." 
            },
            { 
              icon: Code2, 
              title: "API & Backend Clusters", 
              desc: "Robust distributed systems and serverless architectures designed to handle millions of concurrent requests." 
            },
            { 
              icon: ShieldCheck, 
              title: "Cyber-Secure Protocols", 
              desc: "End-to-end encryption and compliance-ready data handling for healthcare, fintech, and enterprise apps." 
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bento-card group border-slate-100 hover:border-brand-emerald/30"
            >
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <item.icon className="w-6 h-6 text-brand-emerald" />
              </div>
              <h3 className="text-2xl font-black text-brand-charcoal mb-4">{item.title}</h3>
              <p className="text-brand-slate font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <section className="mb-32">
          <div className="bento-card-vibrant !p-12 md:!p-20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-emerald/5 blur-[120px] rounded-full -z-10 translate-x-1/2 -translate-y-1/2" />
            <div className="max-w-2xl text-brand-charcoal">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-8">
                Engineering for the <br /> <span className="text-brand-emerald italic">Long-Game.</span>
              </h2>
              <p className="text-lg text-brand-slate font-medium mb-10 leading-relaxed">
                We follow a "Zero-Technical-Debt" philosophy. Every line of code is written with future-proofing in mind, ensuring your application remains fast, secure, and maintainable as you scale from 10k to 100M users.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/80 border border-slate-200 px-6 py-4 rounded-2xl flex items-center gap-3">
                  <span className="font-black text-xs uppercase tracking-widest text-brand-charcoal underline">Rapid Deployment</span>
                </div>
                <div className="bg-white/80 border border-slate-200 px-6 py-4 rounded-2xl flex items-center gap-3">
                  <span className="font-black text-xs uppercase tracking-widest text-brand-charcoal underline">Bank-Grade Security</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="text-center">
          <h2 className="text-4xl font-black tracking-tight mb-8 text-brand-charcoal">Ready to Build Something Massive?</h2>
          <button 
            onClick={onCTA}
            className="bg-brand-emerald text-white px-12 py-6 rounded-2xl font-black text-xl shadow-[0_20px_40px_rgba(80,200,120,0.3)] hover:shadow-[0_25px_50px_rgba(80,200,120,0.4)] transition-all active:scale-95 uppercase tracking-widest cursor-pointer"
          >
            Commence Engineering
          </button>
        </div>
      </div>
    </div>
  );
};

export default DevService;
