import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const WA_LINK = "https://wa.me/XXXXXXXXXXX";

const stats = [
  { value: "120+", label: "Businesses Helped" },
  { value: "500+", label: "Campaigns Managed" },
  { value: "8X", label: "Average ROAS" },
  { value: "97%", label: "Client Satisfaction" },
];

const floatingIcons = [
  { name: "G", label: "Google", color: "#4285F4", x: "8%", y: "20%", delay: 0, size: 52 },
  { name: "f", label: "Facebook", color: "#0866FF", x: "88%", y: "18%", delay: 0.5, size: 48 },
  { name: "▶", label: "YouTube", color: "#FF0000", x: "5%", y: "65%", delay: 1.0, size: 44 },
  { name: "in", label: "LinkedIn", color: "#0A66C2", x: "92%", y: "58%", delay: 1.5, size: 44 },
  { name: "♪", label: "TikTok", color: "#ffffff", x: "82%", y: "80%", delay: 0.8, size: 40 },
  { name: "✦", label: "Analytics", color: "#E37400", x: "15%", y: "82%", delay: 1.2, size: 40 },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    // Fewer particles on mobile for performance
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 25 : 60;
    const particles: { x: number; y: number; vx: number; vy: number; r: number; a: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        a: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!isMobile) {
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 300);
        grad.addColorStop(0, 'rgba(15,82,186,0.08)');
        grad.addColorStop(1, 'rgba(15,82,186,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(166,198,216,${p.a})`;
        ctx.fill();
      });

      if (!isMobile) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(15,82,186,${0.12 * (1 - dist / 100)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="relative min-h-[88dvh] md:min-h-[100dvh] flex items-center justify-center pt-16 md:pt-20 px-4 md:px-6 pb-8 md:pb-0 overflow-hidden">
      {/* Deep gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(15,82,186,0.25)_0%,rgba(0,10,38,1)_70%)]" />

      {/* Animated grid — lighter on mobile */}
      <div className="absolute inset-0 opacity-[0.025] md:opacity-[0.035]" style={{
        backgroundImage: 'linear-gradient(rgba(166,198,216,1) 1px, transparent 1px), linear-gradient(90deg, rgba(166,198,216,1) 1px, transparent 1px)',
        backgroundSize: '70px 70px',
      }} />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Aurora blobs — smaller on mobile */}
      <div className="aurora-blob-1 absolute top-10 left-10 w-[200px] h-[200px] md:w-[500px] md:h-[500px] bg-sapphire/12 rounded-full blur-3xl" />
      <div className="aurora-blob-2 absolute bottom-10 right-10 w-[180px] h-[180px] md:w-[450px] md:h-[450px] bg-sapphire/8 rounded-full blur-3xl" />

      {/* Logo watermark — faint background brand element */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <img
          src="/logo.png"
          alt=""
          aria-hidden="true"
          className="w-[280px] h-[280px] md:w-[520px] md:h-[520px] object-contain opacity-[0.04] md:opacity-[0.05]"
          style={{ filter: 'blur(1px) drop-shadow(0 0 40px rgba(15,82,186,0.3))' }}
        />
      </div>

      {/* Floating platform icons — desktop only */}
      {floatingIcons.map((icon) => (
        <motion.div
          key={icon.label}
          className="absolute hidden md:flex items-center justify-center rounded-2xl glass-card border border-white/10 hover:border-sapphire/50 hover:scale-110 transition-all cursor-default group"
          style={{
            left: icon.x,
            top: icon.y,
            width: icon.size,
            height: icon.size,
            boxShadow: `0 0 20px ${icon.color}20`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 + icon.delay, duration: 0.5, type: 'spring' }}
          whileHover={{ boxShadow: `0 0 30px ${icon.color}50` }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3 + icon.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="font-black text-base" style={{ color: icon.color }}>{icon.name}</span>
          </motion.div>
          <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-powder-blue/60 text-xs whitespace-nowrap">
            {icon.label}
          </div>
        </motion.div>
      ))}

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl mx-auto text-center w-full">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[38px] leading-[1.05] md:text-7xl lg:text-[88px] font-black text-white mb-4 md:mb-6 tracking-tight"
        >
          More Leads.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue via-powder-blue to-sapphire">
            More Sales.
          </span>
          <br />
          Better ROI.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base md:text-xl text-powder-blue/70 mb-7 md:mb-10 max-w-2xl mx-auto leading-relaxed px-2 md:px-0"
        >
          Data-driven paid advertising across Google, Meta, YouTube & LinkedIn — engineered to deliver measurable, scalable growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mb-10 md:mb-14"
        >
          <a href={WA_LINK} target="_blank" rel="noreferrer"
            className="group relative overflow-hidden bg-sapphire text-white px-7 py-4 md:px-10 md:py-5 rounded-full font-bold text-base md:text-lg transition-all pulse-glow-animation hover:scale-105 flex items-center gap-3 w-full sm:w-auto justify-center"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Book a Free Strategy Call
            <div className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
          </a>
          <a href={WA_LINK} target="_blank" rel="noreferrer"
            className="glass-card text-ice-blue px-6 py-4 md:px-8 md:py-5 rounded-full font-semibold text-sm md:text-base border border-sapphire/30 hover:border-sapphire/60 hover:bg-sapphire/10 transition-all w-full sm:w-auto text-center"
          >
            Chat on WhatsApp →
          </a>
        </motion.div>

        {/* Stats — 2x2 on mobile, 4-col on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="glass-card p-3 md:p-5 rounded-2xl flex flex-col items-center justify-center border border-sapphire/20 bg-sapphire/5 backdrop-blur-xl hover:border-sapphire/40 hover:bg-sapphire/10 transition-all"
            >
              <div className="text-2xl md:text-4xl font-black text-white mb-0.5 md:mb-1 text-glow">{stat.value}</div>
              <div className="text-[10px] md:text-xs text-powder-blue/60 font-medium text-center leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 md:h-10 bg-gradient-to-b from-sapphire/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
