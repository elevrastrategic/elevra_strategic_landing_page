import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart3, Globe, TrendingUp } from 'lucide-react';

// Components
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { BentoGrid } from './components/BentoGrid';
import { ContactSection } from './components/ContactSection';
import SEOService from './components/SEOService';
import DevService from './components/DevService';

// Types
import { PageType } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<PageType>('home');

  useEffect(() => {
    // SEO Configuration
    const seoData = {
      home: {
        title: "Elevra Strategic | High-Performance Digital Engineering & Growth",
        description: "High-performance digital engineering for modern brands. We specialize in custom web & mobile development, AI automation, and strategic growth marketing.",
      },
      'seo-service': {
        title: "SEO Mastery & E-commerce Optimization | Elevra Strategic",
        description: "Engineered for volume. Scale your visibility and conversion with Elevra's technical SEO and e-commerce listing frameworks. Built for B2B & high-growth sellers.",
      },
      'dev-service': {
        title: "App & Web Engineering Lab | Elevra Strategic",
        description: "Mission-critical web and mobile app engineering. We build scalable SaaS platforms and native mobile apps designed for performance and security.",
      }
    };

    const currentSeo = seoData[activePage];

    // 1. Update Title
    document.title = currentSeo.title;

    // 2. Update Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', currentSeo.description);

    // 3. Open Graph Tags
    const ogTags = {
      'og:title': currentSeo.title,
      'og:description': currentSeo.description,
      'og:type': 'website',
      'og:url': window.location.href,
      'twitter:card': 'summary_large_image',
      'twitter:title': currentSeo.title,
      'twitter:description': currentSeo.description,
    };

    Object.entries(ogTags).forEach(([name, content]) => {
      let tag = document.querySelector(`meta[property="${name}"]`) || document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        if (name.startsWith('og:')) {
          tag.setAttribute('property', name);
        } else {
          tag.setAttribute('name', name);
        }
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });

    // 4. Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.href);

    // 5. Schema.org Structured Data
    const schemaId = 'seo-structured-data';
    let schemaScript = document.getElementById(schemaId) as HTMLScriptElement;
    if (!schemaScript) {
      schemaScript = document.createElement('script') as HTMLScriptElement;
      schemaScript.id = schemaId;
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }

    const businessSchema = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Elevra Strategic",
      "image": "https://ElevraStrategic.com/logo.png",
      "url": "https://ElevraStrategic.com",
      "telephone": "",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "",
        "addressLocality": "Global",
        "addressRegion": "",
        "postalCode": "",
        "addressCountry": "US"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"
        ],
        "opens": "09:00",
        "closes": "18:00"
      },
      "sameAs": [
        "https://linkedin.com/company/elevra",
        "https://twitter.com/elevra"
      ]
    };
    schemaScript.innerHTML = JSON.stringify(businessSchema);
    
    // Reset scroll position on page change
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activePage]);

  const handleCTAClick = () => {
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <main className="min-h-screen">
      <Nav activePage={activePage} setActivePage={setActivePage} handleCTAClick={handleCTAClick} />
      
      <AnimatePresence mode="wait">
        {activePage === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Hero handleCTAClick={handleCTAClick} />
              
              <BentoGrid setActivePage={setActivePage} />

              {/* Featured Metric Section */}
              <section className="py-20 bg-brand-emerald/5 border-y border-white/5 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-20">
                  <div>
                    <div className="w-16 h-1 bg-brand-emerald mb-10" />
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
                      We focus on the metrics that <span className="text-brand-emerald">actually move the needle.</span>
                    </h2>
                    <div className="space-y-10">
                      <div className="flex gap-6">
                        <div className="w-12 h-12 glass rounded-2xl flex-shrink-0 flex items-center justify-center">
                          <BarChart3 className="text-brand-emerald" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold mb-2">Real-time Attribution</h4>
                          <p className="text-brand-slate leading-relaxed">Know exactly where every dollar of revenue comes from with our proprietary tracking pixels.</p>
                        </div>
                      </div>
                      <div className="flex gap-6">
                        <div className="w-12 h-12 glass rounded-2xl flex-shrink-0 flex items-center justify-center">
                          <Globe className="text-brand-emerald" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold mb-2">Global Infrastructure</h4>
                          <p className="text-brand-slate leading-relaxed">Edge-computing ensures your web assets load in under 400ms anywhere on the planet.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="glass rounded-[40px] p-8 aspect-square flex items-center justify-center relative overflow-hidden group">
                       <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 opacity-10"
                       >
                         <div className="absolute inset-0 border-[20px] border-dotted border-white rounded-full scale-150" />
                       </motion.div>
                       <div className="text-center z-10">
                         <p className="text-brand-emerald text-7xl font-black mb-2 tracking-tighter underline">100%</p>
                         <p className="text-xl font-bold text-brand-slate leading-tight uppercase tracking-widest text-balance">Commitment to Your <br /> Growth Goals</p>
                       </div>
                    </div>
                  </div>
                </div>
              </section>

              <ContactSection />
            </motion.div>
          </motion.div>
        )}

        {activePage === 'seo-service' && (
          <motion.div
            key="seo"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Nav activePage={activePage} setActivePage={setActivePage} handleCTAClick={handleCTAClick} />
            <SEOService onBack={() => setActivePage('home')} onCTA={handleCTAClick} />
          </motion.div>
        )}

        {activePage === 'dev-service' && (
          <motion.div
            key="dev"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Nav activePage={activePage} setActivePage={setActivePage} handleCTAClick={handleCTAClick} />
            <DevService onBack={() => setActivePage('home')} onCTA={handleCTAClick} />
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-20 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-20">
            <div>
              <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => setActivePage('home')}>
                <div className="w-8 h-8 bg-brand-emerald rounded-lg flex items-center justify-center shadow-lg shadow-brand-emerald/20">
                  <TrendingUp className="text-white w-5 h-5" />
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase text-brand-charcoal">Elevra</span>
              </div>
              <p className="text-brand-slate max-w-sm mb-8 font-medium">
                Strategic digital architecture for the ambitious. We don't just innovate; we dominate.
              </p>
              <div className="flex gap-4">
                {['LinkedIn', 'Twitter', 'Instagram'].map(social => (
                  <a key={social} href="#" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-brand-emerald transition-colors">
                    {social}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24 uppercase font-bold">
              <div className="space-y-4">
                <p className="text-xs font-black text-brand-charcoal mb-6">Solutions</p>
                <button onClick={() => setActivePage('dev-service')} className="block text-[10px] font-bold tracking-widest text-brand-slate hover:text-brand-emerald transition-colors cursor-pointer border-none bg-transparent p-0">Apps</button>
                <a href="#" className="block text-[10px] font-bold tracking-widest text-brand-slate hover:text-brand-emerald transition-colors">Automation</a>
                <button onClick={() => setActivePage('seo-service')} className="block text-[10px] font-bold tracking-widest text-brand-slate hover:text-brand-emerald transition-colors cursor-pointer border-none bg-transparent p-0">SEO Mastery</button>
              </div>
              <div className="space-y-4">
                <p className="text-xs font-black text-brand-charcoal mb-6">Strategic</p>
                <a href="#" className="block text-[10px] font-bold tracking-widest text-brand-slate hover:text-brand-emerald transition-colors">Process</a>
                <a href="#" className="block text-[10px] font-bold tracking-widest text-brand-slate hover:text-brand-emerald transition-colors">Audit</a>
                <a href="#" className="block text-[10px] font-bold tracking-widest text-brand-slate hover:text-brand-emerald transition-colors">Growth</a>
              </div>
              <div className="space-y-4">
                <p className="text-xs font-black text-brand-charcoal mb-6">Legal</p>
                <a href="#" className="block text-[10px] font-bold tracking-widest text-brand-slate hover:text-brand-emerald transition-colors">Privacy</a>
                <a href="#" className="block text-[10px] font-bold tracking-widest text-brand-slate hover:text-brand-emerald transition-colors">Terms</a>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-bold text-brand-slate uppercase tracking-widest">© 2026 Elevra Strategic Digital. All rights reserved.</p>
            <p className="text-[10px] font-bold text-brand-emerald uppercase tracking-widest">Designed for high-performance.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
