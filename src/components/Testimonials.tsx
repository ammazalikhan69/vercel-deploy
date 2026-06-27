import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: "Sarah M.",
    role: "Founder, Ecommerce Brand",
    content: "Within 60 days, our ROAS went from 1.4X to 5.8X and we've been scaling ever since. The transparency and communication alone are worth every penny.",
    stars: 5,
    industry: "Ecommerce",
  },
  {
    name: "James R.",
    role: "Director, HVAC Company",
    content: "Khan's approach was completely different. He explained the strategy, set up tracking properly, and delivered 89 leads in the first month. More than we'd gotten in the previous quarter.",
    stars: 5,
    industry: "Local Services",
  },
  {
    name: "Priya T.",
    role: "Marketing VP, SaaS Startup",
    content: "Trial sign-ups tripled and CPA dropped by 72% in four months. Khan doesn't just run ads — he understands our business and what moves the needle.",
    stars: 5,
    industry: "SaaS",
  },
  {
    name: "Ahmed K.",
    role: "Real Estate Developer",
    content: "The audience targeting Khan set up brought us buyers who were actually serious. Closed two deals directly attributed to the campaigns in the first six weeks.",
    stars: 5,
    industry: "Real Estate",
  },
  {
    name: "Linda C.",
    role: "Business Coach",
    content: "The funnel he built — from cold ad to discovery call — is converting at a rate I didn't think was achievable. My calendar hasn't been empty since.",
    stars: 5,
    industry: "Coaching",
  },
  {
    name: "Omar B.",
    role: "CEO, Digital Agency",
    content: "We white-label Khan's services for three of our retainer clients and the results have been exceptional. Responsive, strategic, and the reporting is presentation-ready.",
    stars: 5,
    industry: "Agency",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(15,82,186,0.09)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            Client Voices
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Trusted by Businesses{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              That Demand More
            </span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        {/* Featured testimonial */}
        <div className="relative mb-5 md:mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="glass-card gradient-border rounded-2xl md:rounded-3xl p-5 md:p-12 relative overflow-hidden max-w-4xl mx-auto"
            >
              <div className="absolute top-4 right-6 text-6xl md:text-8xl text-sapphire/10 font-serif leading-none select-none">"</div>
              <div className="relative z-10">
                <div className="mb-3 md:mb-6">
                  <StarRating count={testimonials[current].stars} />
                </div>
                <blockquote className="text-white text-base md:text-xl leading-relaxed mb-5 md:mb-8 font-light">
                  "{testimonials[current].content}"
                </blockquote>
                <div className="flex items-center justify-between flex-wrap gap-3 md:gap-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-sapphire/30 border border-sapphire/50 flex items-center justify-center text-ice-blue font-bold text-base md:text-lg">
                      {testimonials[current].name[0]}
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm md:text-base">{testimonials[current].name}</div>
                      <div className="text-powder-blue/70 text-xs md:text-sm">{testimonials[current].role}</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-sapphire/15 text-ice-blue border border-sapphire/30">
                    {testimonials[current].industry}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mb-6 md:mb-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full min-w-[28px] min-h-[28px] flex items-center justify-center`}
            >
              <div className={`rounded-full transition-all ${
                i === current ? 'w-8 h-2 bg-sapphire' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
              }`} />
            </button>
          ))}
        </div>

        {/* Mini cards grid — desktop only */}
        <div className="hidden md:grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              onClick={() => setCurrent(i)}
              className={`glass-card rounded-2xl p-5 cursor-pointer transition-all duration-300 ${
                i === current ? 'border-sapphire/50 bg-sapphire/10' : 'border-white/5 hover:border-sapphire/25 hover:bg-white/[0.03]'
              }`}
            >
              <StarRating count={t.stars} />
              <p className="text-powder-blue/70 text-xs leading-relaxed mt-3 line-clamp-3">"{t.content}"</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-sapphire/25 flex items-center justify-center text-ice-blue text-xs font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">{t.name}</p>
                  <p className="text-powder-blue/50 text-[10px]">{t.industry}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
