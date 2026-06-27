import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const WA_LINK = "https://wa.me/XXXXXXXXXXX";

const auditItems = [
  { icon: "◎", title: "Campaign Review", desc: "Full analysis of your active campaigns — what's working, what's wasting budget, what's missing." },
  { icon: "⊹", title: "Landing Page Analysis", desc: "Conversion rate assessment with actionable recommendations." },
  { icon: "⬡", title: "Funnel Review", desc: "End-to-end audit to identify where prospects are dropping off." },
  { icon: "◈", title: "Growth Opportunities", desc: "Untapped channels and audiences that could unlock significant growth." },
  { icon: "⟴", title: "Action Plan", desc: "A prioritized 90-day roadmap of the highest-impact actions." },
];

export default function FreeAudit() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(15,82,186,0.12)_0%,transparent_60%)]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sapphire/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Mobile: stacked compact */}
        <div ref={ref}>

          {/* Header — visible on all */}
          <div className="mb-6 md:mb-0 lg:hidden">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 mb-3 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs font-semibold tracking-widest uppercase"
            >
              Free Strategy Audit
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[26px] font-black text-white mb-2 leading-tight"
            >
              Get a Free Digital{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
                Marketing Audit
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-powder-blue/70 text-sm leading-relaxed mb-4"
            >
              Discover exactly where you're leaving revenue on the table — and what to do about it.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left: Content (desktop) */}
            <div className="hidden lg:block">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="inline-block px-4 py-1.5 mb-6 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-sm font-semibold tracking-widest uppercase"
              >
                Free Strategy Audit
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight"
              >
                Get a Free Digital{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
                  Marketing Audit
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-powder-blue/70 text-base leading-relaxed mb-4"
              >
                Most businesses are leaving significant revenue on the table due to fixable issues in their advertising, landing pages, or funnel.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-powder-blue/50 text-sm leading-relaxed mb-10"
              >
                No generic report. No sales pressure. A genuine expert review of your digital marketing.
              </motion.p>
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-sapphire hover:bg-sapphire/80 text-white px-10 py-5 rounded-full font-bold text-base transition-all pulse-glow-animation hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Claim Your Free Audit on WhatsApp
              </motion.a>
            </div>

            {/* Right: Audit items */}
            <div>
              <div className="flex flex-col gap-2.5 md:gap-4">
                {auditItems.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="glass-card gradient-border rounded-xl md:rounded-2xl p-3.5 md:p-5 flex items-start gap-3 md:gap-4 group hover:bg-sapphire/5 hover:border-sapphire/40 transition-all"
                  >
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-sapphire/20 border border-sapphire/30 flex items-center justify-center shrink-0 group-hover:bg-sapphire/30 group-hover:scale-110 transition-all">
                      <span className="text-sapphire text-sm md:text-base">{item.icon}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5 md:mb-1">
                        <span className="text-ice-blue font-bold text-xs">✔</span>
                        <h4 className="text-white font-bold text-sm md:text-base group-hover:text-ice-blue transition-colors">{item.title}</h4>
                      </div>
                      <p className="text-powder-blue/60 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Trust note */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-3 md:mt-6 glass-card rounded-xl md:rounded-2xl p-3.5 md:p-5 border border-sapphire/15 text-center"
              >
                <p className="text-powder-blue/50 text-xs md:text-sm">
                  <span className="text-ice-blue font-semibold">100% free.</span>{' '}
                  No obligation, no pitch deck. Just expert insight.
                </p>
              </motion.div>

              {/* Mobile CTA */}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="lg:hidden mt-4 flex items-center justify-center gap-3 w-full bg-sapphire text-white py-4 rounded-xl font-bold text-base pulse-glow-animation"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Claim Free Audit on WhatsApp
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
