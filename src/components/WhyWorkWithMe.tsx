import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const oldWay = [
  { label: "Generic Targeting", desc: "Broad audiences that waste budget on unqualified clicks" },
  { label: "Guesswork Decisions", desc: "Campaigns run on intuition rather than performance data" },
  { label: "Poor Tracking", desc: "No visibility into which ads actually drove conversions" },
  { label: "Slow Optimization", desc: "Campaigns left running for weeks with no adjustments" },
  { label: "Low ROI", desc: "Ad spend that generates traffic but rarely profitable customers" },
  { label: "Manual Bidding", desc: "Static bids that don't respond to market dynamics" },
];

const newWay = [
  { label: "AI-Powered Targeting", desc: "Machine learning identifies your highest-value audiences" },
  { label: "Data-Driven Decisions", desc: "Every change backed by statistical significance and real results" },
  { label: "Precise Tracking", desc: "Full attribution — every lead and sale traced to its source" },
  { label: "Continuous Optimization", desc: "Weekly analysis, testing, and improvement cycles" },
  { label: "Higher ROI", desc: "Campaigns engineered around profitability, not just clicks" },
  { label: "Automated Bidding", desc: "Smart bidding strategies that adapt to real-time signals" },
];

export default function WhyWorkWithMe() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [tab, setTab] = useState<'old' | 'new'>('new');

  return (
    <section className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,82,186,0.07)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            The Shift
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Traditional vs{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              Data-Driven
            </span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* Mobile tab switcher */}
        <div className="md:hidden mb-4">
          <div className="flex rounded-xl glass-card border border-white/10 p-1 gap-1">
            <button
              onClick={() => setTab('old')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'old' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-powder-blue/60'}`}
            >
              ✕ Traditional
            </button>
            <button
              onClick={() => setTab('new')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'new' ? 'bg-sapphire/30 text-ice-blue border border-sapphire/40' : 'text-powder-blue/60'}`}
            >
              ✓ Data-Driven
            </button>
          </div>
        </div>

        {/* Mobile content */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            {tab === 'old' ? (
              <motion.div
                key="old"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="glass-card rounded-2xl p-4 border border-red-500/20"
              >
                <div className="flex flex-col gap-2">
                  {oldWay.map((item) => (
                    <div key={item.label} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-red-500/5 border border-red-500/10">
                      <span className="text-red-400/70 text-sm mt-0.5 shrink-0">✕</span>
                      <div>
                        <div className="text-white/80 font-semibold text-sm">{item.label}</div>
                        <div className="text-powder-blue/40 text-xs mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="new"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="glass-card rounded-2xl p-4 border border-sapphire/30"
              >
                <div className="flex flex-col gap-2">
                  {newWay.map((item) => (
                    <div key={item.label} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-sapphire/10 border border-sapphire/20">
                      <span className="text-ice-blue text-sm mt-0.5 shrink-0">✓</span>
                      <div>
                        <div className="text-white font-semibold text-sm">{item.label}</div>
                        <div className="text-powder-blue/60 text-xs mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop side-by-side */}
        <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-8 border border-red-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/5 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 font-bold text-lg">✕</div>
                <div>
                  <h3 className="text-white font-bold text-xl">Traditional Marketing</h3>
                  <p className="text-red-400/70 text-sm">Outdated approach, unpredictable results</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {oldWay.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-red-500/5 border border-red-500/10 group hover:bg-red-500/8 transition-colors"
                  >
                    <span className="text-red-400/60 text-sm mt-0.5 shrink-0">✕</span>
                    <div>
                      <div className="text-white/70 font-semibold text-sm">{item.label}</div>
                      <div className="text-powder-blue/40 text-xs mt-0.5">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-8 border border-sapphire/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-56 h-56 bg-sapphire/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sapphire/5 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-sapphire/30 border border-sapphire/50 flex items-center justify-center text-ice-blue font-bold text-lg pulse-glow-animation">✓</div>
                <div>
                  <h3 className="text-white font-bold text-xl">Data-Driven Performance Marketing</h3>
                  <p className="text-sapphire text-sm font-medium">Measurable results, scalable growth</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {newWay.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-sapphire/10 border border-sapphire/20 hover:bg-sapphire/15 hover:border-sapphire/40 transition-all group"
                  >
                    <span className="text-ice-blue text-sm mt-0.5 shrink-0">✓</span>
                    <div>
                      <div className="text-white font-semibold text-sm group-hover:text-ice-blue transition-colors">{item.label}</div>
                      <div className="text-powder-blue/60 text-xs mt-0.5">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
