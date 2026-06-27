import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiInstagram, FiLinkedin, FiTwitter, FiFacebook } from 'react-icons/fi';

const WA_LINK = "https://wa.me/XXXXXXXXXXX";

const sections = {
  About: [
    { label: "My Approach", href: "#process" },
    { label: "Why Choose Me", href: "#" },
    { label: "Free Strategy Audit", href: WA_LINK },
  ],
  Services: [
    { label: "Google Ads", href: "#services" },
    { label: "Meta Ads", href: "#services" },
    { label: "YouTube Ads", href: "#services" },
    { label: "Analytics & Tracking", href: "#services" },
  ],
  Resources: [
    { label: "Case Studies", href: "#case-studies" },
    { label: "Results", href: "#results" },
    { label: "FAQ", href: "#faq" },
  ],
};

const social = [
  { icon: FiFacebook, href: "#", label: "Facebook" },
  { icon: FiInstagram, href: "#", label: "Instagram" },
  { icon: FiLinkedin, href: "#", label: "LinkedIn" },
  { icon: FiTwitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden pb-20 md:pb-0">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-sapphire/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-16 pb-8 md:pb-10 relative z-10">

        {/* Mobile: compact layout */}
        <div className="md:hidden">
          {/* Brand */}
          <div className="flex items-center gap-2.5 mb-4">
            <img src="/logo.png" alt="KHAN SHEHROZ KHAN Logo" className="h-11 w-auto object-contain shrink-0" style={{ filter: 'drop-shadow(0 0 8px rgba(15,82,186,0.7))' }} />
            <div className="font-display font-black text-white tracking-widest uppercase text-xs">Khan Shehroz Khan</div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-sapphire/15 border border-sapphire/30 text-ice-blue py-3 rounded-xl text-sm font-semibold mb-6"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-green-400 shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Book a Free Call on WhatsApp
          </a>

          {/* Mobile links — 3 columns */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {Object.entries(sections).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-white font-bold text-[10px] uppercase tracking-widest mb-2">{title}</h4>
                <div className="flex flex-col gap-1.5">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="text-powder-blue/55 text-[11px] hover:text-ice-blue transition-colors leading-tight"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-2 mb-5">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-full glass-card border border-white/10 flex items-center justify-center text-powder-blue hover:text-white hover:border-sapphire/50 transition-all"
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <p className="text-powder-blue/30 text-[10px]">© 2025 Khan Shehroz Khan. All rights reserved.</p>
        </div>

        {/* Desktop: full layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-14">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo.png" alt="KHAN SHEHROZ KHAN Logo" className="h-12 w-auto object-contain shrink-0" style={{ filter: 'drop-shadow(0 0 10px rgba(15,82,186,0.8))' }} />
              <div className="font-display font-black text-white tracking-widest uppercase text-sm">Khan Shehroz Khan</div>
            </div>
            <p className="text-powder-blue/55 text-sm leading-relaxed mb-6 max-w-xs">
              Helping growth-focused businesses generate measurable leads, sales, and ROI through data-driven paid advertising.
            </p>
            <div className="flex flex-col gap-3 mb-6">
              <a href={WA_LINK} target="_blank" rel="noreferrer"
                className="flex items-center gap-3 text-powder-blue/60 hover:text-ice-blue text-sm transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg glass-card border border-green-500/20 flex items-center justify-center text-green-400 group-hover:border-green-500/40 group-hover:bg-green-500/10 transition-all shrink-0">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                WhatsApp — Book a Free Call
              </a>
              <a href="mailto:hello@khanshehrozkhаn.com"
                className="flex items-center gap-3 text-powder-blue/60 hover:text-ice-blue text-sm transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg glass-card border border-white/10 flex items-center justify-center group-hover:border-sapphire/40 group-hover:bg-sapphire/10 transition-all shrink-0">
                  <FiMail className="w-4 h-4 text-ice-blue" />
                </div>
                hello@khanshehrozkhаn.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              {social.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-9 h-9 rounded-full glass-card border border-white/10 flex items-center justify-center text-powder-blue hover:text-white hover:border-sapphire/50 hover:bg-sapphire/10 transition-all"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(sections).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">{title}</h4>
              <div className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <a key={link.label} href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="text-powder-blue/55 hover:text-ice-blue text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:flex border-t border-white/5 pt-8 flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-powder-blue/35 text-xs">© 2025 Khan Shehroz Khan. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-powder-blue/30 hover:text-powder-blue/60 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-powder-blue/30 hover:text-powder-blue/60 text-xs transition-colors">Terms of Service</a>
          </div>
          <p className="text-powder-blue/25 text-xs">Digital Marketing Consultant · Paid Advertising Specialist</p>
        </div>
      </div>
    </footer>
  );
}
