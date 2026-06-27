import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const steps = [
  { number: "01", title: "Discovery Call", desc: "A focused 30-minute consultation to understand your business, objectives, and what success looks like.", icon: "◎" },
  { number: "02", title: "Business Audit", desc: "A comprehensive review of your existing marketing, analytics setup, and campaigns to find gaps.", icon: "⊹" },
  { number: "03", title: "Market Research", desc: "Competitive intelligence and audience analysis to understand the landscape before spending.", icon: "⬡" },
  { number: "04", title: "Strategy Creation", desc: "A tailored advertising strategy — platforms, budget, funnel design, and creative direction.", icon: "◈" },
  { number: "05", title: "Campaign Setup", desc: "Pixel installation, tracking verification, account architecture, and full QA before launch.", icon: "⟴" },
  { number: "06", title: "Launch", desc: "Controlled campaign launch with real-time monitoring. Every metric tracked in the first 72 hours.", icon: "△" },
  { number: "07", title: "Optimization", desc: "Weekly performance analysis, creative testing, bid adjustments, and audience refinements.", icon: "⬤" },
  { number: "08", title: "Scaling", desc: "Once the winning formula is proven, we scale with precision — expanding budgets and duplicating wins.", icon: "⬆" },
];

function MobileStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`glass-card rounded-xl border overflow-hidden transition-all ${open ? 'border-sapphire/40 bg-sapphire/5' : 'border-white/5'}`}>
      <button
        className="w-full flex items-center gap-3 p-3.5 text-left"
        onClick={() => setOpen(!open)}
      >
        <div className="w-10 h-10 rounded-full bg-navy border-2 border-sapphire flex items-center justify-center shadow-[0_0_12px_rgba(15,82,186,0.4)] shrink-0">
          <span className="text-sapphire text-sm">{step.icon}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sapphire font-display font-black text-lg opacity-30">{step.number}</span>
            <h3 className="text-white font-bold text-sm">{step.title}</h3>
          </div>
        </div>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          className="shrink-0 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-powder-blue"
        >
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3.5">
              <div className="w-full h-px bg-sapphire/15 mb-2.5" />
              <p className="text-powder-blue/70 text-xs leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(15,82,186,0.09)_0%,transparent_60%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            The Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            From Strategy to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              Scalable Results
            </span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* Mobile accordion */}
        <div className="md:hidden flex flex-col gap-2">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
            >
              <MobileStep step={step} index={i} />
            </motion.div>
          ))}
        </div>

        {/* Desktop timeline */}
        <div className="hidden md:block relative">
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-px opacity-40" />
          <div className="flex flex-col gap-0">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                  className={`relative flex items-start gap-6 md:gap-0 pb-10 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 md:w-[calc(50%-40px)] ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 ml-12 md:ml-0'}`}>
                    <div className="glass-card gradient-border rounded-2xl p-6 hover:bg-white/[0.07] transition-all duration-300 group">
                      <div className={`flex items-center gap-3 mb-3 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                        <span className="text-sapphire font-display font-black text-4xl opacity-25">{step.number}</span>
                        <h3 className="text-white font-bold text-xl group-hover:text-ice-blue transition-colors">{step.title}</h3>
                      </div>
                      <p className="text-powder-blue/70 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-0 md:left-1/2 top-6 md:-translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                      className="w-14 h-14 rounded-full bg-navy border-2 border-sapphire flex items-center justify-center shadow-[0_0_20px_rgba(15,82,186,0.5)] z-10"
                    >
                      <span className="text-sapphire text-lg">{step.icon}</span>
                    </motion.div>
                  </div>
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
