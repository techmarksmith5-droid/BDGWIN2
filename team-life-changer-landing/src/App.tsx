import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WaterRipple from './components/WaterRipple';
import GlassMorphCard from './components/GlassMorphCard';
import FloatingCTA from './components/FloatingCTA';
import HeroSection from './sections/HeroSection';
import PainSolutionSection from './sections/PainSolutionSection';
import BenefitsSection from './sections/BenefitsSection';
import SocialProofSection from './sections/SocialProofSection';
import HowItWorksSection from './sections/HowItWorksSection';
import MentorSection from './sections/MentorSection';
import FAQSection from './sections/FAQSection';
import FinalCTASection from './sections/FinalCTASection';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const appRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Smooth scroll setup
    const app = appRef.current;
    if (!app) return;

    // Initialize GSAP ScrollTrigger for smooth animations
    ScrollTrigger.batch('.animate-on-scroll', {
      onEnter: (elements) => {
        gsap.fromTo(elements, 
          {
            opacity: 0,
            y: 50,
            scale: 0.9
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
          }
        );
      },
      onLeave: (elements) => {
        gsap.to(elements, {
          opacity: 0.3,
          duration: 0.5
        });
      },
      onEnterBack: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          duration: 0.5
        });
      }
    });

    // Parallax effect for sections
    gsap.utils.toArray('.parallax-section').forEach((section: any) => {
      gsap.to(section, {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={appRef} className="relative min-h-screen overflow-x-hidden" style={{ touchAction: 'pan-y' }}>
      {/* Interactive Water Ripple Background */}
      <WaterRipple />
      
      {/* Floating WhatsApp CTA */}
      <FloatingCTA />
      
      {/* Main Content */}
      <div className="relative z-10">
        {/* 1. Hero Section */}
        <HeroSection />
        
        {/* 2. Pain → Solution Transition */}
        <PainSolutionSection />
        
        {/* 3. Benefits Grid */}
        <BenefitsSection />
        
        {/* 4. Social Proof */}
        <SocialProofSection />
        
        {/* 5. How It Works */}
        <HowItWorksSection />
        
        {/* 6. Mentor Introduction */}
        <MentorSection />
        
        {/* 7. FAQ Accordion */}
        <FAQSection />
        
        {/* 8. Final CTA */}
        <FinalCTASection />
      </div>
    </div>
  );
}

export default App;