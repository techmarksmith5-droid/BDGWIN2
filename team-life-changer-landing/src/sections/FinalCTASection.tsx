import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassMorphCard from '../components/GlassMorphCard';

gsap.registerPlugin(ScrollTrigger);

const FinalCTASection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaButtonRef = useRef<HTMLButtonElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const ctaButton = ctaButtonRef.current;
    const particles = particlesRef.current;

    if (!section || !headline || !ctaButton) return;

    // Headline animation with cinematic effect
    gsap.fromTo(headline,
      {
        opacity: 0,
        scale: 0.8,
        rotationX: 45
      },
      {
        opacity: 1,
        scale: 1,
        rotationX: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headline,
          start: "top bottom-=100",
          toggleActions: "play none none reverse"
        }
      }
    );

    // CTA Button with light sweep animation
    gsap.fromTo(ctaButton,
      {
        opacity: 0,
        y: 100,
        scale: 0.8
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "back.out(1.7)",
        delay: 0.5,
        scrollTrigger: {
          trigger: ctaButton,
          start: "top bottom-=100",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Continuous pulsing animation for CTA
    gsap.to(ctaButton, {
      scale: 1.05,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      delay: 2
    });

    // Particle animations
    particles.forEach((particle, index) => {
      if (particle) {
        gsap.set(particle, {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          scale: Math.random() * 0.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.3
        });

        gsap.to(particle, {
          y: "-=" + (Math.random() * 200 + 100),
          x: "+= " + (Math.random() * 100 - 50),
          duration: Math.random() * 10 + 10,
          repeat: -1,
          ease: "none",
          delay: index * 0.5
        });

        gsap.to(particle, {
          opacity: Math.random() * 0.8 + 0.2,
          duration: Math.random() * 3 + 2,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        });
      }
    });

    // Light sweep effect on scroll
    const lightSweep = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top center",
        end: "bottom center",
        scrub: 1
      }
    });

    lightSweep.fromTo(section.querySelector('.light-sweep'),
      { x: '-100%', opacity: 0 },
      { x: '100%', opacity: 0.3, duration: 1 }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handleWhatsAppClick = () => {
    window.open('https://chat.whatsapp.com/L8RzWQjtZ8dETEEBSQketw?mode=ac_t', '_blank');
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-gray-900 to-black opacity-90" />
      
      {/* Animated Particles */}
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          ref={el => {
            if (el) particlesRef.current[i] = el;
          }}
          className="absolute w-1 h-1 bg-[#00FF9D] rounded-full opacity-30"
        />
      ))}
      
      {/* Light Sweep Effect */}
      <div className="light-sweep absolute inset-0 bg-gradient-to-r from-transparent via-[#00FF9D]/10 to-transparent transform -skew-x-12" />
      
      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <GlassMorphCard className="p-12 sm:p-16 lg:p-20" glowIntensity="high">
          <div className="space-y-12">
            {/* Cinematic Headline */}
            <h1 
              ref={headlineRef}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
            >
              <span className="gradient-text">
                Your Daily Profit Journey
              </span>
              <br />
              <span className="text-white">
                Starts Now
              </span>
            </h1>
            
            {/* Subheadline */}
            <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Don't let another day pass without earning your financial freedom.
              <br className="hidden sm:block" />
              <span className="text-[#00FF9D] font-semibold">
                Join Team Life Changer TODAY!
              </span>
            </p>
            
            {/* Benefits Recap */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 my-12">
              {[
                { icon: "🏆", text: "8+ Years Proven Track Record" },
                { icon: "💰", text: "3-5% Daily Profit Guaranteed" },
                { icon: "🛡️", text: "Zero Loss Strategy" },
                { icon: "🔄", text: "24/7 Expert Support" }
              ].map((benefit, index) => (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div className="text-3xl">{benefit.icon}</div>
                  <p className="text-sm text-gray-300 text-center">{benefit.text}</p>
                </div>
              ))}
            </div>
            
            {/* Massive CTA Button */}
            <div className="space-y-6">
              <button 
                ref={ctaButtonRef}
                onClick={handleWhatsAppClick}
                className="ripple-btn relative group bg-gradient-to-r from-[#00FF9D] to-[#00CC7E] text-black font-bold text-xl sm:text-2xl lg:text-3xl px-12 sm:px-16 py-6 sm:py-8 rounded-3xl shadow-2xl hover:shadow-[0_0_50px_rgba(0,255,157,0.6)] transition-all duration-300 transform hover:scale-105 overflow-hidden"
              >
                {/* Light sweep effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                
                <span className="relative z-10 flex items-center justify-center space-x-4">
                  <span className="text-2xl sm:text-3xl">🚀</span>
                  <span>Join WhatsApp Group (Free Access)</span>
                </span>
              </button>
              
              {/* Limited Spots Notice */}
              <div className="animate-pulse">
                <p className="text-yellow-400 font-semibold text-lg">
                  ⚠️ Limited Spots Available - Join Before It's Too Late!
                </p>
              </div>
            </div>
            
            {/* Urgency Elements */}
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-4 text-gray-300">
                <span className="flex items-center space-x-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                  <span>500+ Active Members</span>
                </span>
                <span className="hidden sm:block">•</span>
                <span className="flex items-center space-x-2">
                  <span className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></span>
                  <span>Join in Next 24 Hours</span>
                </span>
              </div>
              
              <p className="text-gray-400 text-sm max-w-2xl mx-auto">
                लाखों लोग रोज पैसे कमा रहे हैं। आप कब तक wait करेंगे?
                <br />
                Start your profitable trading journey today with Team Life Changer!
              </p>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-6 pt-8 border-t border-gray-700">
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-[#00FF9D] text-lg">✓</span>
                <span className="text-sm">100% Secure</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-[#00FF9D] text-lg">✓</span>
                <span className="text-sm">No Hidden Fees</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-[#00FF9D] text-lg">✓</span>
                <span className="text-sm">Instant Access</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-[#00FF9D] text-lg">✓</span>
                <span className="text-sm">Money Back Guarantee</span>
              </div>
            </div>
          </div>
        </GlassMorphCard>
      </div>
    </section>
  );
};

export default FinalCTASection;