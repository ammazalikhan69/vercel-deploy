import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const metrics = [
  { label: "ROAS", value: 8.4, suffix: "X", color: "#0F52BA", prefix: "" },
  { label: "CTR", value: 4.7, suffix: "%", color: "#A6C6D8", prefix: "" },
  { label: "Revenue", value: 94, suffix: "K", color: "#D6E6F2", prefix: "$" },
  { label: "Leads", value: 312, suffix: "", color: "#0F52BA", prefix: "" },
  { label: "CPC", value: 1.24, suffix: "", color: "#A6C6D8", prefix: "$" },
  { label: "CPA", value: 18, suffix: "", color: "#D6E6F2", prefix: "$" },
  { label: "Conv. Rate", value: 6.8, suffix: "%", color: "#0F52BA", prefix: "" },
];

function AnimatedMetric({ metric, active, compact = false }: { metric: typeof metrics[0]; active: boolean; compact?: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let current = 0;
    const target = metric.value;
    const duration = 1600;
    const step = 20;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setVal(target); clearInterval(timer); }
      else { setVal(parseFloat(current.toFixed(1))); }
    }, step);
    return () => clearInterval(timer);
  }, [active, metric.value]);

  const displayVal = metric.value % 1 === 0 ? Math.round(val) : val.toFixed(1);

  if (compact) {
    return (
      <div className="glass-card rounded-xl p-3 border border-white/5 relative overflow-hidden">
        <div className="flex items-center justify-between mb-1">
          <span className="text-powder-blue/60 text-[10px] uppercase tracking-wider font-medium">{metric.label}</span>
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: metric.color }} />
        </div>
        <div className="text-xl font-black text-white font-display">
          {metric.prefix}{displayVal}{metric.suffix}
        </div>
        <div className="flex items-end gap-0.5 mt-1.5 h-4">
          {[40, 55, 48, 70, 65, 80, 75, 90, 85, 100].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={active ? { height: `${h}%` } : { height: 0 }}
              transition={{ duration: 0.6, delay: 0.8 + i * 0.06 }}
              className="flex-1 rounded-sm"
              style={{ backgroundColor: metric.color, opacity: 0.3 + (h / 200) }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-5 border border-white/5 hover:border-sapphire/30 transition-all group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sapphire/0 to-sapphire/0 group-hover:from-sapphire/5 group-hover:to-transparent transition-all duration-500" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-powder-blue/60 text-xs uppercase tracking-wider font-medium">{metric.label}</span>
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: metric.color }} />
        </div>
        <div className="text-3xl font-black text-white font-display" style={{ textShadow: `0 0 20px ${metric.color}40` }}>
          {metric.prefix}{displayVal}{metric.suffix}
        </div>
        <div className="flex items-end gap-0.5 mt-3 h-6">
          {[40, 55, 48, 70, 65, 80, 75, 90, 85, 100].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={active ? { height: `${h}%` } : { height: 0 }}
              transition={{ duration: 0.6, delay: 0.8 + i * 0.06 }}
              className="flex-1 rounded-sm"
              style={{ backgroundColor: metric.color, opacity: 0.3 + (h / 200) }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const chartData = [28, 35, 42, 38, 55, 62, 70, 68, 82, 88, 94, 100];

export default function LiveDashboard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,82,186,0.1)_0%,transparent_65%)]" />
      <div className="absolute -top-20 left-1/3 w-72 h-72 bg-sapphire/8 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <div className="text-center mb-8 md:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            Live Performance
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Campaign{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              Dashboard
            </span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* Dashboard container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card gradient-border rounded-2xl md:rounded-3xl p-4 md:p-8 relative overflow-hidden"
        >
          {/* Dashboard header bar */}
          <div className="flex items-center justify-between mb-5 md:mb-8 pb-4 md:pb-5 border-b border-white/5">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="flex gap-1 md:gap-1.5">
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-500/60" />
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-amber-500/60" />
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-powder-blue/50 text-[10px] md:text-xs font-mono hidden sm:inline">campaign_dashboard.live</span>
            </div>
            <div className="flex items-center gap-1.5 text-green-400 text-xs font-semibold">
              <motion.div
                className="w-2 h-2 rounded-full bg-green-400"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              Live
            </div>
          </div>

          {/* Mobile: compact 2x2 grid showing key 4 metrics */}
          <div className="md:hidden grid grid-cols-2 gap-2.5 mb-4">
            {metrics.slice(0, 4).map((m) => (
              <AnimatedMetric key={m.label} metric={m} active={inView} compact />
            ))}
          </div>

          {/* Mobile: mini revenue chart */}
          <div className="md:hidden glass-card rounded-xl p-3.5 border border-white/5 mb-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-white font-bold text-sm">Revenue Growth</p>
              <p className="text-ice-blue font-black text-lg">+257%</p>
            </div>
            <div className="flex items-end gap-1 h-16">
              {chartData.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={inView ? { height: `${h}%` } : { height: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.07, ease: 'easeOut' }}
                  className="flex-1 rounded-t"
                  style={{ background: `linear-gradient(to top, rgba(15,82,186,0.8), rgba(214,230,242,0.5))` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-1.5 text-powder-blue/30 text-[10px]">
              <span>Jan</span><span>Jun</span><span>Dec</span>
            </div>
          </div>

          {/* Desktop: full grid */}
          <div className="hidden md:grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {metrics.slice(0, 4).map((m) => (
              <AnimatedMetric key={m.label} metric={m} active={inView} />
            ))}
          </div>

          {/* Desktop: Revenue chart */}
          <div className="hidden md:block glass-card rounded-2xl p-6 border border-white/5 mb-4">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-white font-bold text-base">Revenue Growth</p>
                <p className="text-powder-blue/50 text-xs">12-month campaign trajectory</p>
              </div>
              <div className="text-right">
                <p className="text-ice-blue font-black text-2xl">+257%</p>
                <p className="text-green-400 text-xs">vs previous period</p>
              </div>
            </div>
            <div className="flex items-end gap-2 h-28">
              {chartData.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={inView ? { height: `${h}%` } : { height: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.07, ease: 'easeOut' }}
                  className="flex-1 rounded-t relative group"
                  style={{ background: `linear-gradient(to top, rgba(15,82,186,0.8), rgba(214,230,242,0.5))` }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-ice-blue text-xs font-bold whitespace-nowrap">
                    M{i + 1}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-powder-blue/30 text-xs">
              <span>Jan</span><span>Jun</span><span>Dec</span>
            </div>
          </div>

          {/* Desktop: Bottom metric row */}
          <div className="hidden md:grid grid-cols-3 gap-4">
            {metrics.slice(4).map((m) => (
              <AnimatedMetric key={m.label} metric={m} active={inView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
