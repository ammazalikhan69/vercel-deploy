import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const WA_LINK = "https://wa.me/XXXXXXXXXXX";

const floatingStats = [
  { value: "8X", label: "Avg ROAS" },
  { value: "$40M+", label: "Revenue" },
  { value: "120+", label: "Businesses" },
];

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative py-16 md:py-32 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-[#001540] to-navy" />
      <div className="aurora-blob-1 absolute top-0 left-1/4 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-sapphire/15 rounded-full blur-3xl" />
      <div className="aurora-blob-2 absolute bottom-0 right-1/4 w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-sapphire/10 rounded-full blur-3xl" />

      {/* Floating particles — desktop only for performance */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:block w-1 h-1 bg-sapphire/40 rounded-full"
          style={{ left: `${(i * 8.3) % 100}%`, top: `${(i * 7.3) % 100}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.15, 0.55, 0.15] }}
          transition={{ duration: 3 + (i % 4), delay: (i * 0.3) % 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto text-center" ref={ref}>

        {/* Floating stat pills */}
        <div className="flex justify-center gap-2 md:gap-4 mb-6 md:mb-12 flex-wrap">
          {floatingStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="float-animation glass-card px-4 py-2 md:px-5 md:py-2.5 rounded-full border border-sapphire/30 flex items-center gap-2"
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <span className="text-white font-bold text-sm md:text-base">{stat.value}</span>
              <span className="text-powder-blue/60 text-xs md:text-sm">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase mb-3 md:mb-5"
        >
          The Next Step Is Yours
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-[34px] leading-[1.05] md:text-6xl lg:text-7xl font-black text-white mb-4 md:mb-6 tracking-tight"
        >
          Ready to Scale{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue via-powder-blue to-sapphire">
            Your Business?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-powder-blue/70 text-base md:text-xl max-w-2xl mx-auto mb-2 md:mb-4 leading-relaxed"
        >
          Let's build profitable campaigns that generate consistent leads, customers, and long-term growth.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hidden md:block text-powder-blue/40 text-base max-w-xl mx-auto mb-12"
        >
          Book a free 30-minute strategy call. No pitch, no pressure — just a focused conversation about your business.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mt-6 md:mt-0 mb-6 md:mb-10"
        >
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="group relative overflow-hidden bg-sapphire text-white px-7 py-4 md:px-10 md:py-5 rounded-full font-bold text-base md:text-lg transition-all pulse-glow-animation hover:scale-105 flex items-center gap-3 w-full sm:w-auto justify-center"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Book a Free Strategy Call
            <div className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="glass-card text-ice-blue px-6 py-4 md:px-8 md:py-5 rounded-full font-semibold text-sm md:text-base border border-sapphire/30 hover:border-sapphire/60 hover:bg-sapphire/10 transition-all w-full sm:w-auto text-center"
          >
            Chat on WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-powder-blue/35 text-xs"
        >
          {["Free Consultation", "No Long-Term Contracts", "Results-Focused", "Direct Expert Access"].map((item) => (
            <span key={item} className="flex items-center gap-1.5">
              <span className="w-1 h-1 bg-sapphire/50 rounded-full" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
