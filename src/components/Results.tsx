import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const metrics = [
  { value: 40, suffix: "M+", prefix: "$", label: "Revenue Generated", desc: "Across all industries" },
  { value: 500, suffix: "+", prefix: "", label: "Campaigns Managed", desc: "Google, Meta, YouTube & more" },
  { value: 8, suffix: "X", prefix: "", label: "Campaign ROAS", desc: "Average return on ad spend" },
  { value: 65, suffix: "%", prefix: "", label: "Avg CPL Reduction", desc: "Cost per lead improvement" },
];

const kpis = [
  { label: "CTR Improvement", value: "+180%", bar: 78, icon: "◎" },
  { label: "Cost Per Lead Reduction", value: "−65%", bar: 65, icon: "⊹" },
  { label: "Conversion Rate (Landing Pages)", value: "+210%", bar: 85, icon: "⬡" },
  { label: "Client Retention Rate", value: "94%", bar: 94, icon: "◈" },
];

function Counter({ target, prefix, suffix, active }: { target: number; prefix: string; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else { setCount(Math.floor(start)); }
    }, step);
    return () => clearInterval(timer);
  }, [active, target]);
  return <span className="text-3xl md:text-6xl font-black text-white font-display">{prefix}{count}{suffix}</span>;
}

function KPIBar({ label, value, bar, icon, delay }: { label: string; value: string; bar: number; icon: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-sapphire text-xs">{icon}</span>
          <span className="text-powder-blue text-xs md:text-sm font-medium">{label}</span>
        </div>
        <span className="text-ice-blue font-bold text-xs md:text-sm">{value}</span>
      </div>
      <div className="h-1.5 md:h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${bar}%` } : { width: 0 }}
          transition={{ duration: 1.4, delay, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-sapphire to-ice-blue relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 w-8 blur-sm shimmer-bar" />
        </motion.div>
      </div>
    </div>
  );
}

export default function Results() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="results" className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,82,186,0.1)_0%,transparent_65%)]" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-sapphire/8 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            Proof of Performance
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Results That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              Speak for Themselves
            </span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* Metric Cards — 2x2 on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-8 md:mb-12">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card gradient-border rounded-2xl p-4 md:p-7 text-center relative overflow-hidden group hover:bg-sapphire/5 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-sapphire/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <Counter target={metric.value} prefix={metric.prefix} suffix={metric.suffix} active={inView} />
                <div className="text-ice-blue font-semibold text-xs md:text-sm mt-1.5 mb-0.5">{metric.label}</div>
                <div className="text-powder-blue/40 text-[10px] md:text-xs">{metric.desc}</div>
                <div className="w-6 h-px bg-sapphire mx-auto mt-3 group-hover:w-12 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* KPI Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card gradient-border rounded-2xl md:rounded-3xl p-5 md:p-12"
        >
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6 md:mb-10">
            <h3 className="text-white font-bold text-base md:text-2xl">Campaign Performance Dashboard</h3>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-500/15 border border-green-500/30 text-green-400">
              Live Benchmarks
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            {kpis.map((kpi, i) => (
              <KPIBar key={kpi.label} {...kpi} delay={i * 0.15} />
            ))}
          </div>

          {/* Growth chart — hidden on mobile to save space */}
          <div className="hidden md:block mt-10 pt-8 border-t border-white/5">
            <p className="text-powder-blue/40 text-xs uppercase tracking-widest mb-4">Growth Trajectory</p>
            <div className="flex items-end gap-2 h-20">
              {[20, 28, 35, 42, 55, 63, 72, 80, 88, 92, 95, 100].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease: 'easeOut' }}
                  className="flex-1 rounded-t bg-gradient-to-t from-sapphire to-ice-blue/60 opacity-70 hover:opacity-100 transition-opacity"
                  title={`Month ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-powder-blue/30 text-xs">
              <span>Month 1</span>
              <span>Month 6</span>
              <span>Month 12</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
