import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Target, TrendingUp, CheckCircle2 } from 'lucide-react';

interface SEOServiceProps {
  onBack: () => void;
  onCTA: () => void;
}

export const SEOService: React.FC<SEOServiceProps> = ({ onBack, onCTA }) => {
  return (
    <div className="min-h-screen bg-brand-bg pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-brand-slate hover:text-brand-charcoal transition-colors mb-12 font-bold uppercase tracking-widest text-xs group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 border-brand-emerald/20">
            <Search className="w-4 h-4 text-brand-emerald" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-emerald">B2B & E-commerce Framework</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-brand-charcoal leading-[0.9] mb-8">
            <span className="gradient-text-vibrant">Strategic Growth</span> Through <br /> Performance-first SEO.
          </h1>
          <p className="text-xl text-brand-slate font-medium max-w-2xl leading-relaxed">
            We transform search engines from discovery tools into revenue engines. Engineered for B2B decision-makers and high-volume e-commerce sellers.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-6 mb-32">
          {[
            { 
              title: "Invisible Authority", 
              desc: "You are buried under competitors who understand algorithms better. We restore your dominance.",
              accent: "red"
            },
            { 
              title: "Stagnant Margins", 
              desc: "High acquisition costs are eating your profit. Organic visibility is the only long-term fix.",
              accent: "orange"
            },
            { 
              title: "Search Architecture", 
              desc: "We treat every query as a conversion opportunity. Compounding value month-over-month.",
              accent: "emerald"
            }
          ].map((card, i) => (
            <div key={i} className="bento-card-vibrant !p-8">
               <h3 className="text-2xl font-black text-brand-charcoal mb-4">{card.title}</h3>
               <p className="text-brand-slate font-medium leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </section>

        <div className="bento-card-vibrant bg-brand-emerald !p-12 text-center text-brand-charcoal">
          <h2 className="text-4xl font-black tracking-tight mb-6 text-brand-charcoal">Ready for Strategic Growth?</h2>
          <p className="text-brand-charcoal/70 text-lg font-bold mb-10 max-w-xl mx-auto uppercase tracking-widest text-xs">
            Book your complimentary technical audit today and stop leaving revenue on the table.
          </p>
          <button 
            onClick={onCTA}
            className="bg-brand-charcoal text-white px-10 py-5 rounded-2xl font-black text-xl hover:shadow-2xl transition-all active:scale-95 cursor-pointer"
          >
            Claim Your Audit
          </button>
        </div>
      </div>
    </div>
  );
};

export default SEOService;
