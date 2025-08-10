import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassMorphCard from '../components/GlassMorphCard';

gsap.registerPlugin(ScrollTrigger);

const HowItWorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);

  const steps = [
    {
      number: "01",
      title: "Join WhatsApp Group",
      description: "Click the link and join our exclusive trading community instantly",
      icon: "📱"
    },
    {
      number: "02",
      title: "Get Live Signals",
      description: "Receive real-time trading signals with entry, target, and stop-loss levels",
      icon: "📶"
    },
    {
      number: "03",
      title: "Execute Trades",
      description: "Follow our precise instructions and execute trades on your preferred platform",
      icon: "🎯"
    },
    {
      number: "04",
      title: "Earn Daily Profits",
      description: "Watch your profits grow with our proven 3-5% daily return strategy",
      icon: "💰"
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const stepElements = stepsRef.current;

    if (!section || !path || !stepElements.length) return;

    // Path animation
    const pathLength = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength
    });

    // Create timeline for path animation
    const pathTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top center",
        end: "bottom center",
        scrub: 1
      }
    });

    pathTimeline.to(path, {
      strokeDashoffset: 0,
      duration: 1,
      ease: "none"
    });

    // Step animations
    stepElements.forEach((step, index) => {
      gsap.fromTo(step,
        {
          opacity: 0,
          scale: 0.5,
          rotationY: 90
        },
        {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: step,
            start: "top bottom-=100",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Floating animation
      gsap.to(step, {
        y: -10,
        duration: 2 + (index * 0.5),
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: index * 0.2
      });
    });

    return () => {
      pathTimeline.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6">
            How It Works
          </h2>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Simple 4-step process to start your profitable trading journey
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connecting Path */}
          <div className="hidden lg:block absolute inset-0 z-0">
            <svg className="w-full h-full" viewBox="0 0 800 400">
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00FF9D" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#00CC7E" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#00AA6B" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path
                ref={pathRef}
                d="M 100 100 Q 250 50 400 100 T 700 100"
                stroke="url(#pathGradient)"
                strokeWidth="3"
                fill="none"
                className="drop-shadow-lg"
              />
            </svg>
          </div>

          {/* Steps Grid */}
          <div className="grid lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div
                key={index}
                ref={el => {
                  if (el) stepsRef.current[index] = el;
                }}
                className="text-center"
              >
                <GlassMorphCard className="p-8 h-full relative overflow-hidden group" glowIntensity="medium">
                  {/* Background Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00FF9D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Step Number */}
                  <div className="relative z-10 mb-6">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-r from-[#00FF9D] to-[#00CC7E] rounded-full flex items-center justify-center text-black font-bold text-xl shadow-2xl group-hover:scale-110 transition-transform duration-300">
                      {step.number}
                    </div>
                  </div>
                  
                  {/* Icon */}
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-[#00FF9D] transition-colors duration-300">
                    {step.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Progress Indicator */}
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#00FF9D] to-transparent w-0 group-hover:w-full transition-all duration-500" />
                  
                  {/* Floating Particles */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-[#00FF9D] rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 w-1 h-1 bg-white rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
                </GlassMorphCard>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-on-scroll">
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to Start Your Journey?
            </h3>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Join thousands of successful traders who are already earning consistent daily profits
            </p>
            <button 
              onClick={() => window.open('https://chat.whatsapp.com/L8RzWQjtZ8dETEEBSQketw?mode=ac_t', '_blank')}
              className="ripple-btn bg-gradient-to-r from-[#00FF9D] to-[#00CC7E] text-black font-bold text-lg px-12 py-6 rounded-2xl shadow-2xl hover:shadow-[0_0_30px_rgba(0,255,157,0.4)] transition-all duration-300 transform hover:scale-105"
            >
              <span className="flex items-center justify-center space-x-3">
                <span>🚀</span>
                <span>Join WhatsApp Group Now</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;