import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const WA_LINK = "https://wa.me/XXXXXXXXXXX";

const solutions = [
  {
    tag: "01 — Search & Discovery",
    title: "Google & YouTube Advertising",
    headline: "Capture buyers the moment they're ready.",
    desc: "Search intent is the highest-value signal in digital marketing. We build Google & YouTube campaigns engineered around revenue — not impressions.",
    features: [
      { label: "Search Campaigns", desc: "Appear first when buyers are actively searching" },
      { label: "Shopping Ads", desc: "Products front and center in Google results" },
      { label: "YouTube Campaigns", desc: "Video ads that build trust and drive action" },
      { label: "Remarketing", desc: "Re-engage visitors who didn't convert yet" },
    ],
    gradient: "from-blue-600/15 via-sapphire/10 to-transparent",
    accentColor: "text-blue-400",
    borderColor: "border-blue-500/20",
    dotColor: "bg-blue-400",
    iconColor: "#4285F4",
    icon: "G",
    flip: false,
  },
  {
    tag: "02 — Social & Community",
    title: "Facebook & Instagram Advertising",
    headline: "Reach your audience where they live.",
    desc: "3 billion users. Unmatched audience depth. We architect full-funnel Meta campaigns that build awareness, generate leads, and scale revenue.",
    features: [
      { label: "Social Advertising", desc: "Strategic campaigns across Facebook & Instagram" },
      { label: "Lead Generation", desc: "Native lead forms and funnel-based approaches" },
      { label: "Ecommerce Growth", desc: "Dynamic product ads and purchase campaigns" },
      { label: "Creative Testing", desc: "Systematic creative and audience experiments" },
    ],
    gradient: "from-sapphire/15 via-powder-blue/5 to-transparent",
    accentColor: "text-sapphire",
    borderColor: "border-sapphire/25",
    dotColor: "bg-sapphire",
    iconColor: "#0866FF",
    icon: "f",
    flip: true,
  },
  {
    tag: "03 — Conversion Architecture",
    title: "Sales Funnels & Conversion Optimization",
    headline: "Turn traffic into predictable revenue.",
    desc: "A landing page converting at 8% vs 2% quadruples your ROAS without changing your budget. We engineer the post-click experience — not leave it to chance.",
    features: [
      { label: "Landing Pages", desc: "Built to convert, not just look good" },
      { label: "Funnel Architecture", desc: "Multi-step journeys that nurture and close" },
      { label: "CRO", desc: "Systematic testing to improve every metric" },
      { label: "Customer Journey", desc: "Full-path analysis from first click to purchase" },
    ],
    gradient: "from-emerald-600/12 via-sapphire/8 to-transparent",
    accentColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
    dotColor: "bg-emerald-400",
    iconColor: "#10b981",
    icon: "◈",
    flip: false,
  },
];

function MobileAccordion({ sol, index }: { sol: typeof solutions[0]; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className={`glass-card rounded-2xl border ${sol.borderColor} overflow-hidden`}>
      <button
        className="w-full flex items-center justify-between gap-3 p-4 text-left"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-base shrink-0"
            style={{ background: `${sol.iconColor}20`, color: sol.iconColor, border: `1px solid ${sol.iconColor}30` }}
          >
            {sol.icon}
          </div>
          <div>
            <div className={`text-[10px] font-bold uppercase tracking-widest ${sol.accentColor} mb-0.5`}>{sol.tag}</div>
            <h3 className="text-white font-bold text-sm leading-tight">{sol.title}</h3>
          </div>
        </div>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          className="shrink-0 w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-powder-blue"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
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
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              <p className="text-powder-blue/65 text-xs leading-relaxed mb-3">{sol.desc}</p>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {sol.features.map((f) => (
                  <div key={f.label} className="bg-white/[0.04] border border-white/8 rounded-lg p-2.5">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${sol.dotColor}`} />
                      <span className="text-white font-semibold text-xs">{f.label}</span>
                    </div>
                    <p className="text-powder-blue/40 text-[10px]">{f.desc}</p>
                  </div>
                ))}
              </div>
              <a href={WA_LINK} target="_blank" rel="noreferrer"
                className={`inline-flex items-center gap-1.5 glass-card border ${sol.borderColor} px-4 py-2 rounded-full text-xs font-semibold text-white`}
              >
                Discuss This Service →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FeaturedSolutions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(15,82,186,0.07)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-20" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >Core Solutions</motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Three Pillars of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">Performance Growth</span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* Mobile accordion */}
        <div className="md:hidden flex flex-col gap-3">
          {solutions.map((sol, i) => (
            <MobileAccordion key={sol.title} sol={sol} index={i} />
          ))}
        </div>

        {/* Desktop full layout */}
        <div className="hidden md:flex flex-col gap-20">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${sol.flip ? 'lg:grid-flow-dense' : ''}`}
            >
              <div className={sol.flip ? 'lg:col-start-2' : ''}>
                <div className={`text-xs font-bold uppercase tracking-widest mb-3 ${sol.accentColor}`}>{sol.tag}</div>
                <h3 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight">{sol.title}</h3>
                <p className="text-xl font-semibold text-ice-blue/70 mb-4">{sol.headline}</p>
                <p className="text-powder-blue/55 text-base leading-relaxed mb-8">{sol.desc}</p>
                <a href={WA_LINK} target="_blank" rel="noreferrer"
                  className={`inline-flex items-center gap-2 glass-card border ${sol.borderColor} px-6 py-3 rounded-full text-sm font-semibold text-white hover:bg-sapphire/15 transition-all group`}
                >
                  Discuss This Service
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
              <div className={sol.flip ? 'lg:col-start-1' : ''}>
                <div className={`glass-card rounded-3xl p-8 border ${sol.borderColor} relative overflow-hidden`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${sol.gradient}`} />
                  <div className="absolute top-4 right-6 text-7xl font-black opacity-10 select-none" style={{ color: sol.iconColor }}>{sol.icon}</div>
                  <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {sol.features.map((f, j) => (
                      <motion.div
                        key={f.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: j * 0.08 }}
                        whileHover={{ y: -3 }}
                        className="bg-white/[0.04] border border-white/8 rounded-xl p-4 hover:bg-white/[0.08] hover:border-white/15 transition-all"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${sol.dotColor}`} />
                          <span className="text-white font-semibold text-sm">{f.label}</span>
                        </div>
                        <p className="text-powder-blue/45 text-xs">{f.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="relative z-10 flex items-center gap-2 justify-center mt-6">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <motion.div
                        key={k} className={`rounded-full ${sol.dotColor} opacity-20`}
                        style={{ width: 6 + k * 3, height: 6 + k * 3 }}
                        animate={{ opacity: [0.15, 0.4, 0.15] }}
                        transition={{ duration: 2 + k * 0.3, repeat: Infinity, delay: k * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
