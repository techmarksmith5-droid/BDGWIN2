import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassMorphCard from '../components/GlassMorphCard';

gsap.registerPlugin(ScrollTrigger);

const BenefitsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const benefits = [
    {
      icon: "🎯",
      title: "Live Research Based Predictions",
      description: "Get 3-5 level winning predictions based on real-time market research and analysis",
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: "💰",
      title: "3%-5% Daily Salary + Team Commission",
      description: "Earn consistent daily profits plus additional commission from team performance",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: "🤝",
      title: "24/7 Support & Mentorship – Free",
      description: "Round-the-clock support and personal mentorship at absolutely no extra cost",
      color: "from-orange-500 to-red-600"
    },
    {
      icon: "🛡️",
      title: "Proven Zero Loss Strategy",
      description: "Our time-tested strategy ensures your capital is protected while maximizing returns",
      color: "from-cyan-500 to-blue-600"
    },
    {
      icon: "📊",
      title: "Real-Time Market Analysis",
      description: "Access to professional market analysis and trading insights updated in real-time",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: "🚀",
      title: "Instant Execution Signals",
      description: "Lightning-fast trading signals delivered instantly to maximize profit opportunities",
      color: "from-yellow-500 to-orange-600"
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;

    if (!section || !cards.length) return;

    // Staggered animation for cards
    ScrollTrigger.batch(cards, {
      onEnter: (elements) => {
        gsap.fromTo(elements, 
          {
            opacity: 0,
            y: 100,
            rotationX: 45,
            scale: 0.8
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            scale: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out"
          }
        );
      },
      onLeave: (elements) => {
        gsap.to(elements, {
          opacity: 0.7,
          scale: 0.95,
          duration: 0.5
        });
      },
      onEnterBack: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          scale: 1,
          duration: 0.5
        });
      }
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
            Why Choose Team Life Changer?
          </h2>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Experience the difference with our proven methodology and comprehensive support system
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              ref={el => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group cursor-pointer"
            >
              <GlassMorphCard className="p-8 h-full relative overflow-hidden" glowIntensity="medium">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Content */}
                <div className="relative z-10 space-y-4">
                  {/* Icon */}
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#00FF9D] transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed">
                    {benefit.description}
                  </p>
                  
                  {/* Hover Effect Line */}
                  <div className="w-0 h-1 bg-gradient-to-r from-[#00FF9D] to-transparent group-hover:w-full transition-all duration-500 mt-4" />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-[#00FF9D] rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-white rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
              </GlassMorphCard>
            </div>
          ))}
        </div>
        
        {/* CTA Button */}
        <div className="text-center mt-16 animate-on-scroll">
          <button 
            onClick={() => window.open('https://chat.whatsapp.com/L8RzWQjtZ8dETEEBSQketw?mode=ac_t', '_blank')}
            className="ripple-btn bg-gradient-to-r from-[#00FF9D] to-[#00CC7E] text-black font-bold text-lg px-12 py-6 rounded-2xl shadow-2xl hover:shadow-[0_0_30px_rgba(0,255,157,0.4)] transition-all duration-300 transform hover:scale-105"
          >
            <span className="flex items-center justify-center space-x-3">
              <span>🎯</span>
              <span>Start Your Profit Journey Today</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;