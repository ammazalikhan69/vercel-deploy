import React from 'react';
import { CustomCursor } from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustLogos from '@/components/TrustLogos';
import Services from '@/components/Services';
import FeaturedSolutions from '@/components/FeaturedSolutions';
import WhyWorkWithMe from '@/components/WhyWorkWithMe';
import WhyChoose from '@/components/WhyChoose';
import HowItWorks from '@/components/HowItWorks';
import Results from '@/components/Results';
import LiveDashboard from '@/components/LiveDashboard';
import CaseStudies from '@/components/CaseStudies';
import Testimonials from '@/components/Testimonials';
import FreeAudit from '@/components/FreeAudit';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import MobileStickyBar from '@/components/MobileStickyBar';

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <Hero />
      <TrustLogos />
      <Services />
      <FeaturedSolutions />
      <WhyWorkWithMe />
      <WhyChoose />
      <HowItWorks />
      <Results />
      <LiveDashboard />
      <CaseStudies />
      <Testimonials />
      <FreeAudit />
      <FAQ />
      <FinalCTA />
      <Footer />
      <MobileStickyBar />
    </main>
  );
}
