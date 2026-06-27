import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: "How much budget do I need to get started?",
    a: "We generally recommend $1,000–$2,000/month in ad spend. For Google Ads, $1,500+/month allows proper keyword testing. For Meta, $1,000/month gives the algorithm enough volume to learn effectively.",
  },
  {
    q: "Which advertising platform is best for my business?",
    a: "It depends on your customer's buying journey. Google Ads excels at capturing high-intent buyers. Meta is powerful for interest-based targeting, ecommerce, and lead gen. YouTube bridges both. We'll recommend the right mix based on your audience and goals.",
  },
  {
    q: "How quickly can I expect to see results?",
    a: "Meaningful data typically emerges within 2–3 weeks. Most campaigns show positive ROI signals by week 4–6. Google Search campaigns often perform faster. Meta requires roughly 50+ conversions before the algorithm fully optimizes.",
  },
  {
    q: "Do you fully manage campaigns or just advise?",
    a: "Full management — end-to-end. Account setup, campaign build, creative direction, targeting, optimization, reporting, and scaling. You have full access and transparency, but the day-to-day is completely handled.",
  },
  {
    q: "Can you work with international businesses?",
    a: "Yes. I work across multiple countries and time zones. Paid advertising has no geographical limits — campaigns can target any country, region, or language.",
  },
  {
    q: "What makes this different from an agency?",
    a: "Agencies assign you to a junior manager juggling 30+ clients. With me, you get a specialist who manages your campaigns personally — no handoffs, no lost context. I care about your results because my reputation depends on them.",
  },
  {
    q: "Is there a minimum contract length?",
    a: "I work on flexible monthly agreements with no lock-in. I recommend committing to at least 3 months to see meaningful results, but clients stay because of results — not contracts.",
  },
  {
    q: "How do you report on campaign performance?",
    a: "You receive weekly reports with clear commentary — not just numbers, but explanation of what they mean and what actions we're taking. Plus access to a live dashboard showing spend, revenue, leads, and ROAS in real time.",
  },
];

function FAQItem({ q, a, isOpen, onToggle, delay }: {
  q: string; a: string; isOpen: boolean; onToggle: () => void; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay }}
      className={`glass-card rounded-xl md:rounded-2xl overflow-hidden border transition-all duration-300 ${
        isOpen ? 'border-sapphire/40 bg-sapphire/5' : 'border-white/5 hover:border-sapphire/20'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-4 md:p-6 text-left min-h-[52px]"
      >
        <span className={`font-semibold text-sm md:text-base transition-colors leading-snug ${isOpen ? 'text-ice-blue' : 'text-white'}`}>
          {q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className={`shrink-0 w-6 h-6 md:w-7 md:h-7 rounded-full border flex items-center justify-center transition-all ${
            isOpen ? 'border-sapphire bg-sapphire/20 text-ice-blue' : 'border-white/20 text-powder-blue'
          }`}
        >
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 md:px-6 md:pb-6">
              <div className="w-full h-px bg-sapphire/20 mb-3 md:mb-5" />
              <p className="text-powder-blue/75 text-xs md:text-sm leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-14 md:py-28 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(15,82,186,0.08)_0%,transparent_65%)]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-16" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 md:mb-4 border border-sapphire/40 rounded-full bg-sapphire/10 text-ice-blue text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Common Questions,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-sapphire">
              Straight Answers
            </span>
          </motion.h2>
          <div className="divider-glow mt-5 md:mt-8" />
        </div>

        <div className="flex flex-col gap-2 md:gap-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              delay={i * 0.03}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
