import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassMorphCard from '../components/GlassMorphCard';

gsap.registerPlugin(ScrollTrigger);

const MentorSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  const stats = [
    { number: "8+", label: "Years Experience", icon: "🏆" },
    { number: "500+", label: "Active Traders", icon: "👥" },
    { number: "95%", label: "Success Rate", icon: "🎯" },
    { number: "24/7", label: "Support Available", icon: "🔄" }
  ];

  const achievements = [
    "8+ years of consistent trading experience",
    "Certified market analyst and trading expert",
    "Zero loss strategy developer",
    "Mentored 500+ successful traders",
    "Featured in multiple trading publications",
    "24/7 dedicated support provider"
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const content = contentRef.current;
    const statElements = statsRef.current;

    if (!section || !photo || !content) return;

    // Photo animation with 3D effect
    gsap.fromTo(photo,
      {
        opacity: 0,
        scale: 0.8,
        rotationY: 45
      },
      {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: photo,
          start: "top bottom-=100",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Content animation
    gsap.fromTo(content,
      {
        opacity: 0,
        x: 100
      },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: content,
          start: "top bottom-=100",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Stats animation
    statElements.forEach((stat, index) => {
      gsap.fromTo(stat,
        {
          opacity: 0,
          y: 50,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          delay: index * 0.1,
          scrollTrigger: {
            trigger: stat,
            start: "top bottom-=50",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    // Floating animation for photo
    gsap.to(photo, {
      y: -15,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      delay: 1
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6">
            Meet Your Mentor
          </h2>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Learn from the expert who has helped thousands achieve financial freedom
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo Section */}
          <div ref={photoRef} className="relative flex justify-center lg:justify-start">
            <div className="relative">
              {/* Main Photo Container */}
              <GlassMorphCard className="p-8 relative overflow-hidden" glowIntensity="high">
                {/* Animated Border */}
                <div className="absolute inset-0 rounded-2xl">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00FF9D] via-transparent to-[#00FF9D] opacity-50 animate-pulse" />
                </div>
                
                {/* Photo */}
                <div className="relative z-10">
                  <div className="w-80 h-80 mx-auto bg-gradient-to-br from-gray-800 to-gray-900 rounded-full p-4 shadow-2xl">
                    <div className="w-full h-full bg-gradient-to-br from-[#00FF9D]/20 to-transparent rounded-full flex items-center justify-center text-6xl">
                      🧑‍💼
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-[#00FF9D] to-[#00CC7E] rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-black font-bold text-xl">✓</span>
                </div>
                
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center float">
                  <span className="text-white font-bold text-xl">🏆</span>
                </div>
              </GlassMorphCard>
              
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#00FF9D]/20 to-transparent rounded-full blur-3xl scale-125 -z-10" />
            </div>
          </div>

          {/* Content Section */}
          <div ref={contentRef} className="space-y-8">
            <GlassMorphCard className="p-8" glowIntensity="medium">
              {/* Name and Title */}
              <div className="mb-6">
                <h3 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                  Trading Expert & Mentor
                </h3>
                <p className="text-xl text-gray-300">
                  Founder, Team Life Changer
                </p>
              </div>
              
              {/* Description */}
              <div className="space-y-4 mb-8">
                <p className="text-gray-300 leading-relaxed">
                  With over 8 years of experience in financial markets, our lead mentor has 
                  developed the revolutionary Zero Loss Strategy that has helped thousands of 
                  traders achieve consistent daily profits.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Specializing in risk management and market analysis, the mentor provides 
                  24/7 support to ensure every member's success in their trading journey.
                </p>
              </div>
              
              {/* Achievements */}
              <div className="space-y-3">
                <h4 className="text-lg font-bold text-[#00FF9D] mb-4">Key Achievements:</h4>
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="text-[#00FF9D] text-lg">✓</span>
                    <span className="text-gray-300">{achievement}</span>
                  </div>
                ))}
              </div>
            </GlassMorphCard>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={el => {
                if (el) statsRef.current[index] = el;
              }}
            >
              <GlassMorphCard className="p-6 text-center group cursor-pointer" glowIntensity="low">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 text-sm sm:text-base">
                  {stat.label}
                </div>
              </GlassMorphCard>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-on-scroll">
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Get Personal Mentorship
            </h3>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Join our exclusive group and get direct access to expert guidance
            </p>
            <button 
              onClick={() => window.open('https://chat.whatsapp.com/L8RzWQjtZ8dETEEBSQketw?mode=ac_t', '_blank')}
              className="ripple-btn bg-gradient-to-r from-[#00FF9D] to-[#00CC7E] text-black font-bold text-lg px-12 py-6 rounded-2xl shadow-2xl hover:shadow-[0_0_30px_rgba(0,255,157,0.4)] transition-all duration-300 transform hover:scale-105"
            >
              <span className="flex items-center justify-center space-x-3">
                <span>🤝</span>
                <span>Connect with Mentor</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MentorSection;