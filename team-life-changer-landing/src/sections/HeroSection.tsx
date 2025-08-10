import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import GlassMorphCard from '../components/GlassMorphCard';

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    const phone = phoneRef.current;

    if (!hero || !title || !phone) return;

    // Initial setup
    gsap.set([title, phone], { opacity: 0 });

    // Create timeline
    const tl = gsap.timeline({ delay: 0.5 });

    // Animate title letter by letter
    const titleText = title.textContent || '';
    title.innerHTML = titleText
      .split('')
      .map(char => char === ' ' ? ' ' : `<span class="inline-block">${char}</span>`)
      .join('');

    tl.to(title, { opacity: 1, duration: 0.1 })
      .fromTo(
        title.querySelectorAll('span'),
        { opacity: 0, y: 50, rotationX: 90 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.05,
          stagger: 0.02,
          ease: "back.out(1.7)"
        }
      )
      .fromTo(
        phone,
        { opacity: 0, x: 100, rotationY: 45 },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 1,
          ease: "power3.out"
        },
        "-=0.5"
      );

    // Floating animation for phone
    gsap.to(phone, {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      delay: 2
    });

    // Parallax effect
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (phone) {
        gsap.to(phone, {
          y: scrollY * 0.3,
          duration: 0.3
        });
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      tl.kill();
    };
  }, []);

  const handleWhatsAppClick = () => {
    window.open('https://chat.whatsapp.com/L8RzWQjtZ8dETEEBSQketw?mode=ac_t', '_blank');
  };

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Main Headline */}
            <h1 
              ref={titleRef}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
            >
              <span className="gradient-text">
                8+ Years of Trust – Zero Loss Strategy for Daily Profit
              </span>
            </h1>

            {/* Hindi Subheadline */}
            <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 font-medium">
              गलत prediction, fake groups और withdrawal की परेशानियों से छुटकारा पाएं
            </p>

            {/* CTA Button */}
            <div className="animate-on-scroll">
              <button 
                onClick={handleWhatsAppClick}
                className="ripple-btn relative group bg-gradient-to-r from-[#00FF9D] to-[#00CC7E] text-black font-bold text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 rounded-2xl shadow-2xl hover:shadow-[0_0_30px_rgba(0,255,157,0.4)] transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center space-x-3">
                  <span>🚀</span>
                  <span>Join WhatsApp Group (Free Access)</span>
                </span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6">
              {[
                { icon: "🏆", text: "8+ Years Experience" },
                { icon: "💰", text: "3–5% Daily Profit" },
                { icon: "🔄", text: "24/7 Support" }
              ].map((badge, index) => (
                <GlassMorphCard key={index} className="px-4 py-3 animate-on-scroll" glowIntensity="low">
                  <div className="flex items-center space-x-2 text-sm sm:text-base">
                    <span className="text-xl">{badge.icon}</span>
                    <span className="text-white font-medium">{badge.text}</span>
                  </div>
                </GlassMorphCard>
              ))}
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div ref={phoneRef} className="relative">
              <GlassMorphCard className="p-6 max-w-sm" glowIntensity="high">
                {/* Phone Frame */}
                <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl p-2 shadow-2xl">
                  {/* Screen */}
                  <div className="bg-black rounded-2xl overflow-hidden">
                    {/* Status Bar */}
                    <div className="bg-gray-900 px-4 py-2 flex justify-between items-center text-xs text-white">
                      <span>9:41</span>
                      <div className="flex space-x-1">
                        <div className="w-1 h-1 bg-white rounded-full"></div>
                        <div className="w-1 h-1 bg-white rounded-full"></div>
                        <div className="w-1 h-1 bg-white rounded-full"></div>
                      </div>
                      <span>100%</span>
                    </div>
                    
                    {/* WhatsApp Header */}
                    <div className="bg-[#075E54] px-4 py-3 flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
                      <div>
                        <div className="text-white font-semibold text-sm">Team Life Changer</div>
                        <div className="text-gray-300 text-xs">Online</div>
                      </div>
                    </div>
                    
                    {/* Chat Messages */}
                    <div className="p-4 space-y-3 bg-[#0C1317] min-h-[300px]">
                      {/* Blurred message bubbles */}
                      <div className="flex justify-end">
                        <div className="bg-[#005C4B] text-white p-3 rounded-2xl rounded-tr-sm max-w-xs blur-sm">
                          <div className="text-sm">Today's profit target achieved! 📈</div>
                          <div className="text-xs text-gray-300 mt-1">2:30 PM</div>
                        </div>
                      </div>
                      
                      <div className="flex">
                        <div className="bg-[#1F2C33] text-white p-3 rounded-2xl rounded-tl-sm max-w-xs blur-sm">
                          <div className="text-sm">🎯 Next signal coming at 3:00 PM</div>
                          <div className="text-xs text-gray-300 mt-1">2:31 PM</div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end">
                        <div className="bg-[#005C4B] text-white p-3 rounded-2xl rounded-tr-sm max-w-xs blur-sm">
                          <div className="text-sm">Thanks for the amazing signals! 🙏</div>
                          <div className="text-xs text-gray-300 mt-1">2:32 PM</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#00FF9D] rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-black font-bold text-sm">✓</span>
                </div>
                
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center float">
                  <span className="text-white font-bold">💰</span>
                </div>
              </GlassMorphCard>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#00FF9D] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[#00FF9D] rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;