import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const reasons = [
  { icon: "◎", title: "ROI Focused", desc: "Every decision is made through a single lens: your return on investment." },
  { icon: "⊹", title: "Transparent Reporting", desc: "Full visibility at all times — weekly reports, live dashboards, honest commentary." },
  { icon: "⬡", title: "Data-Driven Decisions", desc: "No hunches. Every optimization is backed by statistically meaningful data." },
  { icon: "◈", title: "Fast Communication", desc: "Rapid response times and proactive updates — you'll never wonder what's happening." },
  { icon: "⟴", title: "Continuous Optimization", desc: "Weekly testing, analysis, and refinement ensures performance compounds over time." },
  { icon: "⬤", title: "Scalable Growth", desc: "Strategies built to grow with your business — structured and systematic." },
  { icon: "△", title: "Performance Tracking", desc: "Every lead and conversion traced back to the exact campaign that generated it." },
  { icon: "◇", title: "Business-First Strategy", desc: "Business growth is the goal. Every strategy starts with your revenue targets." },
];

export default function WhyChoose() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(15,82,186,0.09)_0%,transparent_60%)]" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-sapphire/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            The Advantage
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Why Choose{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              Khan Shehroz Khan
            </span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* 2-col on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group glass-card gradient-border rounded-2xl p-4 md:p-6 hover:bg-sapphire/5 hover:border-sapphire/40 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-sapphire/0 to-sapphire/0 group-hover:from-sapphire/5 group-hover:to-transparent transition-all duration-500" />
              <div className="relative z-10">
                <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-sapphire/15 border border-sapphire/25 flex items-center justify-center mb-3 md:mb-5 group-hover:bg-sapphire/25 group-hover:border-sapphire/50 group-hover:scale-110 transition-all duration-300">
                  <span className="text-sapphire text-base md:text-xl">{r.icon}</span>
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-ice-blue text-xs font-bold">✔</span>
                  <h3 className="text-white font-bold text-sm md:text-base group-hover:text-ice-blue transition-colors leading-tight">{r.title}</h3>
                </div>
                <p className="text-powder-blue/60 text-xs leading-relaxed line-clamp-3 md:line-clamp-none">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
