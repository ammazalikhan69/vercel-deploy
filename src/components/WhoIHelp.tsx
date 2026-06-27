import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FiShoppingBag, FiMapPin, FiCode, FiHome, FiHeart,
  FiUsers, FiBriefcase, FiTool
} from 'react-icons/fi';

const clients = [
  { icon: FiShoppingBag, title: "Ecommerce Brands", desc: "Scale product sales and lower acquisition costs with precision targeting" },
  { icon: FiMapPin, title: "Local Businesses", desc: "Dominate your local market and generate a consistent flow of qualified leads" },
  { icon: FiCode, title: "SaaS Companies", desc: "Accelerate trial sign-ups and paid conversions through data-driven funnels" },
  { icon: FiHome, title: "Real Estate", desc: "Attract serious buyers and sellers with hyper-targeted ad campaigns" },
  { icon: FiHeart, title: "Healthcare", desc: "Connect with patients ethically while maintaining compliance and trust" },
  { icon: FiUsers, title: "Coaches & Experts", desc: "Fill your calendar with high-ticket clients who genuinely need your expertise" },
  { icon: FiBriefcase, title: "Agencies", desc: "White-label campaign management and performance results you can stand behind" },
  { icon: FiTool, title: "Service Businesses", desc: "Build a predictable pipeline of qualified inquiries and stop relying on referrals" },
];

function TiltCard({ children, delay }: { children: React.ReactNode; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 14;
    setTilt({ x, y });
  };
  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
    >
      {children}
    </motion.div>
  );
}

export default function WhoIHelp() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="who-i-help" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(15,82,186,0.08)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-sm font-semibold tracking-widest uppercase"
          >
            Who I Work With
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Built for Businesses That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              Demand Results
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-subtitle mx-auto"
          >
            Whether you're scaling an ecommerce empire or filling a local service calendar — if you want measurable growth from paid advertising, we're a fit.
          </motion.p>
          <div className="divider-glow mt-8" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {clients.map((client, i) => (
            <TiltCard key={client.title} delay={i * 0.07}>
              <div className="glass-card gradient-border rounded-2xl p-7 h-full flex flex-col gap-4 group hover:bg-white/[0.08] transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-sapphire/20 border border-sapphire/30 flex items-center justify-center group-hover:bg-sapphire/30 group-hover:border-sapphire/60 group-hover:scale-110 transition-all duration-300">
                  <client.icon className="w-5 h-5 text-ice-blue" />
                </div>
                <h3 className="text-white font-bold text-lg group-hover:text-ice-blue transition-colors">
                  {client.title}
                </h3>
                <p className="text-powder-blue/80 text-sm leading-relaxed flex-1">
                  {client.desc}
                </p>
                <div className="w-8 h-px bg-sapphire/40 group-hover:w-full group-hover:bg-sapphire/80 transition-all duration-500" />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
