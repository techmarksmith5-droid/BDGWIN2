import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassMorphCard from '../components/GlassMorphCard';

gsap.registerPlugin(ScrollTrigger);

const PainSolutionSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const painCardsRef = useRef<HTMLDivElement[]>([]);
  const solutionRef = useRef<HTMLDivElement>(null);

  const painPoints = [
    {
      icon: "❌",
      title: "Wrong Predictions",
      description: "Tired of losing money on inaccurate market predictions?"
    },
    {
      icon: "💸",
      title: "Withdrawal Issues",
      description: "Struggling with platforms that don't let you withdraw profits?"
    },
    {
      icon: "🚫",
      title: "Fake Groups",
      description: "Fed up with fake trading groups that promise but never deliver?"
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const painCards = painCardsRef.current;
    const solution = solutionRef.current;

    if (!section || !painCards.length || !solution) return;

    // Initial setup
    gsap.set(solution, { opacity: 0, scale: 0 });

    // Create timeline for the transition
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top center",
        end: "bottom center",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          
          // Dissolve pain cards
          painCards.forEach((card, index) => {
            gsap.to(card, {
              opacity: 1 - progress,
              scale: 1 - (progress * 0.5),
              rotationY: progress * 180,
              duration: 0.3
            });
          });
          
          // Show solution
          if (progress > 0.7) {
            gsap.to(solution, {
              opacity: (progress - 0.7) / 0.3,
              scale: 0.5 + ((progress - 0.7) / 0.3) * 0.5,
              duration: 0.3
            });
          }
        }
      }
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Pain Points */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {painPoints.map((pain, index) => (
            <div
              key={index}
              ref={el => {
                if (el) painCardsRef.current[index] = el;
              }}
            >
              <GlassMorphCard className="p-8 text-center h-full" glowIntensity="medium">
                <div className="text-6xl mb-4">{pain.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{pain.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{pain.description}</p>
              </GlassMorphCard>
            </div>
          ))}
        </div>
        
        {/* Solution Panel */}
        <div ref={solutionRef} className="text-center">
          <GlassMorphCard className="p-12" glowIntensity="high">
            <div className="space-y-6">
              <div className="text-8xl">✨</div>
              <h2 className="text-5xl font-bold gradient-text">The Solution is Here!</h2>
              <p className="text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Join <span className="text-[#00FF9D] font-bold">Team Life Changer</span> - 
                India's most trusted trading community with 8+ years of proven success
              </p>
              <div className="flex justify-center space-x-8 text-lg">
                <div className="flex items-center space-x-2">
                  <span className="text-[#00FF9D] text-2xl">✓</span>
                  <span>Zero Loss Strategy</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[#00FF9D] text-2xl">✓</span>
                  <span>Instant Withdrawals</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[#00FF9D] text-2xl">✓</span>
                  <span>100% Authentic</span>
                </div>
              </div>
            </div>
          </GlassMorphCard>
        </div>
      </div>
    </section>
  );
};

export default PainSolutionSection;