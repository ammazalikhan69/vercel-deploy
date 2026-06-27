import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const cases = [
  {
    industry: "Ecommerce — Fashion & Apparel",
    challenge: "DTC brand bleeding money on Meta Ads with 1.6X ROAS. Audience fatigue and poor creative were destroying margins.",
    tag: "Meta Ads",
    period: "90 Days",
    before: [
      { label: "Monthly Revenue", value: "$28K" },
      { label: "ROAS", value: "1.6X" },
      { label: "Cost Per Purchase", value: "$74" },
    ],
    after: [
      { label: "Monthly Revenue", value: "$112K" },
      { label: "ROAS", value: "7.1X" },
      { label: "Cost Per Purchase", value: "$16" },
    ],
    growth: "+300% Revenue",
    highlight: "7.1X ROAS",
    color: "from-blue-500/15 to-transparent",
    border: "border-blue-500/25",
  },
  {
    industry: "Local Service — HVAC Company",
    challenge: "Home services business relying on word-of-mouth with no consistent inbound lead flow.",
    tag: "Google Ads",
    period: "60 Days",
    before: [
      { label: "Monthly Leads", value: "11" },
      { label: "Cost Per Lead", value: "$152" },
      { label: "Monthly Revenue", value: "$18K" },
    ],
    after: [
      { label: "Monthly Leads", value: "94" },
      { label: "Cost Per Lead", value: "$28" },
      { label: "Monthly Revenue", value: "$76K" },
    ],
    growth: "+754% Leads",
    highlight: "$28 CPL",
    color: "from-sapphire/20 to-transparent",
    border: "border-sapphire/30",
  },
  {
    industry: "SaaS — B2B Project Management",
    challenge: "Solid organic growth but paid advertising wasn't profitable. High CPAs burning through runway.",
    tag: "Google + LinkedIn",
    period: "120 Days",
    before: [
      { label: "Trial Sign-ups/mo", value: "280" },
      { label: "CPA (Paid)", value: "$230" },
      { label: "Trial → Paid", value: "9%" },
    ],
    after: [
      { label: "Trial Sign-ups/mo", value: "1,380" },
      { label: "CPA (Paid)", value: "$52" },
      { label: "Trial → Paid", value: "31%" },
    ],
    growth: "+394% Trials",
    highlight: "77% CPA Drop",
    color: "from-powder-blue/12 to-transparent",
    border: "border-powder-blue/20",
  },
];

export default function CaseStudies() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="case-studies" className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(15,82,186,0.09)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            Case Studies
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Real Campaigns,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              Real Results
            </span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* Mobile horizontal carousel */}
        <div className="md:hidden">
          <div className="mobile-carousel px-1 pb-3">
            {cases.map((c, i) => (
              <motion.div
                key={c.industry}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`mobile-carousel-item glass-card rounded-2xl overflow-hidden border ${c.border} flex flex-col`}
                style={{ width: '80vw', maxWidth: '300px' }}
              >
                <div className={`bg-gradient-to-br ${c.color} p-4 border-b border-white/5`}>
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-sapphire/30 text-ice-blue border border-sapphire/40">{c.tag}</span>
                    <span className="text-[10px] text-powder-blue/50">{c.period}</span>
                  </div>
                  <h3 className="text-white font-bold text-sm mb-2 leading-tight">{c.industry}</h3>
                  <p className="text-powder-blue/60 text-[11px] leading-relaxed line-clamp-2">{c.challenge}</p>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="grid grid-cols-2 gap-3 mb-4 flex-1">
                    <div>
                      <p className="text-[10px] font-bold text-red-400/80 uppercase tracking-widest mb-2">Before</p>
                      <div className="space-y-2">
                        {c.before.map((b) => (
                          <div key={b.label}>
                            <div className="text-powder-blue/40 text-[10px]">{b.label}</div>
                            <div className="text-red-400/80 font-bold text-sm">{b.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-ice-blue uppercase tracking-widest mb-2">After</p>
                      <div className="space-y-2">
                        {c.after.map((a) => (
                          <div key={a.label}>
                            <div className="text-powder-blue/40 text-[10px]">{a.label}</div>
                            <div className="text-white font-bold text-sm">{a.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center justify-center p-2 rounded-lg bg-sapphire/15 border border-sapphire/30">
                      <span className="text-ice-blue font-black text-xs">{c.growth}</span>
                    </div>
                    <div className="flex items-center justify-center p-2 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-white font-bold text-xs">{c.highlight}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-powder-blue/30 text-xs mt-1">Swipe to see all cases →</p>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.industry}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className={`glass-card rounded-3xl overflow-hidden border ${c.border} hover:border-sapphire/50 transition-all duration-400 group flex flex-col`}
            >
              <div className={`bg-gradient-to-br ${c.color} p-6 border-b border-white/5`}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-sapphire/30 text-ice-blue border border-sapphire/40">{c.tag}</span>
                  <span className="text-xs text-powder-blue/50">{c.period}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-3 leading-tight">{c.industry}</h3>
                <div>
                  <p className="text-xs font-semibold text-powder-blue/50 uppercase tracking-widest mb-1">Challenge</p>
                  <p className="text-powder-blue/65 text-xs leading-relaxed">{c.challenge}</p>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="grid grid-cols-2 gap-4 mb-6 flex-1">
                  <div>
                    <p className="text-xs font-bold text-red-400/80 uppercase tracking-widest mb-3">Before</p>
                    <div className="space-y-3">
                      {c.before.map((b) => (
                        <div key={b.label}>
                          <div className="text-powder-blue/40 text-xs">{b.label}</div>
                          <div className="text-red-400/80 font-bold text-base">{b.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-ice-blue uppercase tracking-widest mb-3">After</p>
                    <div className="space-y-3">
                      {c.after.map((a) => (
                        <div key={a.label}>
                          <div className="text-powder-blue/40 text-xs">{a.label}</div>
                          <div className="text-white font-bold text-base group-hover:text-ice-blue transition-colors">{a.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-center p-3 rounded-xl bg-sapphire/15 border border-sapphire/30">
                    <span className="text-ice-blue font-black text-base">{c.growth}</span>
                  </div>
                  <div className="flex items-center justify-center p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-white font-bold text-base">{c.highlight}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-powder-blue/40 text-xs italic mt-6 md:mt-8"
        >
          * All results are from real campaigns. Individual outcomes vary based on industry, offer quality, and budget.
        </motion.p>
      </div>
    </section>
  );
}
