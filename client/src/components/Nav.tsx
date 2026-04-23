import React from 'react';
import { TrendingUp, Menu, X } from 'lucide-react';
import { NavProps, PageType } from '../types';

export const Nav: React.FC<NavProps> = ({ activePage, setActivePage, handleCTAClick }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems: { label: string; id: PageType }[] = [
    { label: 'Solutions', id: 'home' },
    { label: 'Engineering', id: 'dev-service' },
    { label: 'SEO Excellence', id: 'seo-service' },
  ];

  const handleNavClick = (id: PageType) => {
    setActivePage(id);
    setIsMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => handleNavClick('home')}
        >
          <div className="w-8 h-8 bg-brand-emerald rounded-lg flex items-center justify-center shadow-lg shadow-brand-emerald/20 group-hover:animate-shake">
            <TrendingUp className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase text-brand-charcoal">Elevra</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-xs font-black uppercase tracking-widest transition-colors cursor-pointer ${
                activePage === item.id ? 'text-brand-emerald' : 'text-brand-slate hover:text-brand-emerald'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={handleCTAClick}
            className="bg-brand-charcoal text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-brand-emerald transition-all active:scale-95 cursor-pointer"
          >
            Get Strategy
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-charcoal"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-6 py-8 space-y-6 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="block w-full text-left text-sm font-black uppercase tracking-widest text-brand-charcoal"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              handleCTAClick();
              setIsMenuOpen(false);
            }}
            className="w-full bg-brand-emerald text-white py-4 rounded-xl text-sm font-black uppercase tracking-widest"
          >
            Get Strategy
          </button>
        </div>
      )}
    </nav>
  );
};
