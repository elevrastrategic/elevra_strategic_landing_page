import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Database, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [dbStatus, setDbStatus] = useState<boolean | null>(null);

  useEffect(() => {
    const checkDb = async () => {
      try {
        const response = await fetch('/api/db-health');
        const data = await response.json();
        setDbStatus(data.status === 'connected');
      } catch (err) {
        setDbStatus(false);
      }
    };
    checkDb();
    const interval = setInterval(checkDb, 10000); // Check every 10s
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32 max-w-5xl mx-auto px-6">
      <div className="grid md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-12 bento-card border-brand-emerald/30 bg-brand-emerald/5 !p-0 overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Left Brand Panel */}
            <div className="p-12 md:w-1/2 flex flex-col justify-between bg-brand-emerald text-brand-charcoal">
              <div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-8 leading-tight">
                  Let's Scale <br /> Your Vision.
                </h2>
                <div className="space-y-6">
                  {['Complimentary Strategy Audit', 'Custom Engineering Roadmap', 'ROI Focused Deployment'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-brand-charcoal rounded-full" />
                      <span className="text-xs font-black uppercase tracking-widest">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-12 opacity-40 text-[10px] font-black uppercase tracking-widest leading-loose">
                Established 2026 <br /> Elevra Strategic Lab
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="p-12 md:w-1/2 bg-white">
              {/* Persistence Monitor */}
              <div className="mb-8 flex items-center justify-between">
                {dbStatus === false && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-full border border-red-100 animate-pulse">
                    <AlertCircle className="w-3 h-3" />
                    <span className="text-[8px] font-black uppercase tracking-wider">Sync Delayed - Offline</span>
                  </div>
                )}
                {dbStatus === true && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-brand-emerald rounded-full border border-emerald-100">
                    <Database className="w-3 h-3" />
                    <span className="text-[8px] font-black uppercase tracking-wider text-brand-emerald">Live Lead Sync Active</span>
                  </div>
                )}
              </div>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-brand-emerald" />
                    </div>
                    <h3 className="text-2xl font-black text-brand-charcoal mb-2">Brief Received.</h3>
                    <p className="text-brand-slate font-medium mb-8">
                      Our strategic lead will reach out within 12 business hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="text-brand-emerald font-black uppercase tracking-widest text-xs hover:underline cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                      <input
                        required
                        type="text"
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:border-brand-emerald focus:outline-none transition-colors text-brand-charcoal font-bold"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Company Email</label>
                        <input
                          required
                          type="email"
                          className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:border-brand-emerald focus:outline-none transition-colors text-brand-charcoal font-bold"
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Number</label>
                        <input
                          required
                          type="tel"
                          className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:border-brand-emerald focus:outline-none transition-colors text-brand-charcoal font-bold"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Growth Inquiry</label>
                      <textarea
                        required
                        rows={3}
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:border-brand-emerald focus:outline-none transition-colors resize-none text-brand-charcoal font-bold"
                        placeholder="Scale our Next.js architecture..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    {status === 'error' && (
                      <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest italic">
                        Submission failed. Please try again.
                      </p>
                    )}

                    <button
                      disabled={status === 'submitting'}
                      type="submit"
                      className="w-full bg-brand-emerald text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-[0_20px_40px_rgba(80,200,120,0.2)] hover:shadow-[0_25px_50px_rgba(80,200,120,0.3)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'submitting' ? 'Processing...' : 'Submit Proposal'}
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
