import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const WA_LINK = "https://wa.me/XXXXXXXXXXX";

const serviceGroups = [
  {
    title: "Google Ads",
    tagline: "Reach buyers when they're ready.",
    color: "#4285F4",
    services: ["Search Campaigns", "Shopping Ads", "Performance Max", "Remarketing"],
    icon: "G",
  },
  {
    title: "Meta Ads",
    tagline: "Scale across Facebook & Instagram.",
    color: "#0866FF",
    services: ["Facebook Ads", "Instagram Ads", "Retargeting", "Lead Gen Forms"],
    icon: "f",
  },
  {
    title: "YouTube Ads",
    tagline: "Video that converts at scale.",
    color: "#FF0000",
    services: ["Skippable Ads", "Awareness Campaigns", "Conversion Campaigns", "Remarketing"],
    icon: "▶",
  },
  {
    title: "LinkedIn Ads",
    tagline: "B2B leads from decision-makers.",
    color: "#0A66C2",
    services: ["Sponsored Content", "InMail Campaigns", "Executive Targeting", "Lead Gen"],
    icon: "in",
  },
  {
    title: "TikTok Ads",
    tagline: "Creative video, massive reach.",
    color: "#fe2c55",
    services: ["In-Feed Ads", "Brand Awareness", "Ecommerce Growth", "Video Ads"],
    icon: "♪",
  },
  {
    title: "Landing Pages",
    tagline: "Traffic without conversion is waste.",
    color: "#10b981",
    services: ["Funnel Strategy", "CRO", "A/B Testing", "High-Converting Pages"],
    icon: "◈",
  },
  {
    title: "Analytics & Tracking",
    tagline: "See exactly what's working.",
    color: "#E37400",
    services: ["GA4 Setup", "Meta Pixel", "Google Tag Manager", "Attribution"],
    icon: "⬡",
  },
  {
    title: "Growth Strategy",
    tagline: "Plan first. Spend smarter.",
    color: "#A6C6D8",
    services: ["Marketing Audit", "Competitor Research", "Scaling Plan", "Budget Planning"],
    icon: "⬆",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(15,82,186,0.08)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-14" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >Services</motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Every Platform.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-powder-blue to-sapphire">One Expert.</span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {serviceGroups.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/15 transition-all duration-300 relative overflow-hidden group"
              style={{ boxShadow: hovered === i ? `0 0 40px ${s.color}25` : undefined }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse at top left, ${s.color}10, transparent 70%)` }}
              />
              <div className="relative z-10">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-xl font-black group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `${s.color}20`, color: s.color, border: `1px solid ${s.color}30` }}
                >
                  {s.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-1 group-hover:text-ice-blue transition-colors">{s.title}</h3>
                <p className="text-powder-blue/55 text-sm mb-4">{s.tagline}</p>
                <div className="flex flex-col gap-1.5">
                  {s.services.map((svc) => (
                    <div key={svc} className="flex items-center gap-2 text-xs text-powder-blue/40 group-hover:text-powder-blue/60 transition-colors">
                      <div className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                      {svc}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-1 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: s.color }}>
                  <span>Get started</span>
                  <motion.span className="inline-block" animate={hovered === i ? { x: [0, 4, 0] } : {}} transition={{ repeat: Infinity, duration: 1 }}>→</motion.span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile horizontal scroll carousel */}
        <div className="md:hidden">
          <div className="mobile-carousel px-1 pb-4">
            {serviceGroups.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="mobile-carousel-item glass-card rounded-2xl p-4 border border-white/5 relative overflow-hidden"
                style={{ width: '72vw', maxWidth: '260px', boxShadow: `0 0 20px ${s.color}15` }}
              >
                <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(ellipse at top left, ${s.color}15, transparent 70%)` }} />
                <div className="relative z-10">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-base font-black"
                    style={{ background: `${s.color}20`, color: s.color, border: `1px solid ${s.color}30` }}
                  >
                    {s.icon}
                  </div>
                  <h3 className="text-white font-bold text-base mb-0.5">{s.title}</h3>
                  <p className="text-powder-blue/55 text-xs mb-3 leading-snug">{s.tagline}</p>
                  <div className="flex flex-col gap-1">
                    {s.services.slice(0, 3).map((svc) => (
                      <div key={svc} className="flex items-center gap-1.5 text-[11px] text-powder-blue/50">
                        <div className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                        {svc}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Scroll hint */}
          <p className="text-center text-powder-blue/30 text-xs mt-1">Swipe to see all services →</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-8 md:mt-10"
        >
          <a href={WA_LINK} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-3 bg-sapphire hover:bg-sapphire/80 text-white px-7 py-3.5 md:px-10 md:py-4 rounded-full font-bold text-sm md:text-base transition-all pulse-glow-animation hover:scale-105"
          >
            Discuss Your Campaign on WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
