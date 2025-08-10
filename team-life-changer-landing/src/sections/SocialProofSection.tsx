import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassMorphCard from '../components/GlassMorphCard';

gsap.registerPlugin(ScrollTrigger);

const SocialProofSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Mumbai",
      avatar: "/images/professional_customer_testimonial_avatar_social_proof.jpg",
      rating: 5,
      text: "8 महीने से Team Life Changer के साथ हूं। हर दिन 3-4% profit मिल रहा है। Best trading group ever!",
      profit: "₹45,000/month"
    },
    {
      name: "Priya Sharma",
      location: "Delhi",
      avatar: "/images/professional_customer_testimonial_avatar_social_proof.jpg_15",
      rating: 5,
      text: "Zero loss strategy really works! मैंने पिछले 6 महीने में एक भी loss नहीं देखा। Thank you Team Life Changer!",
      profit: "₹32,000/month"
    },
    {
      name: "Amit Patel",
      location: "Ahmedabad",
      avatar: "/images/professional_customer_testimonial_avatar_social_proof.jpg",
      rating: 5,
      text: "24/7 support और accurate predictions के लिए धन्यवाद। My family's financial situation has completely changed.",
      profit: "₹58,000/month"
    },
    {
      name: "Sneha Gupta",
      location: "Bangalore",
      avatar: "/images/professional_customer_testimonial_avatar_social_proof.jpg_15",
      rating: 5,
      text: "Working professional हूं, part-time trading से monthly 25k+ earn कर रही हूं। Highly recommended!",
      profit: "₹25,000/month"
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const carousel = carouselRef.current;
    const badge = badgeRef.current;

    if (!section || !carousel || !badge) return;

    // Infinite carousel animation
    const testimonialCards = carousel.children;
    const cardWidth = 400; // Approximate card width
    const totalWidth = testimonialCards.length * cardWidth;

    gsap.set(carousel, { x: 0 });
    
    const carouselAnimation = gsap.to(carousel, {
      x: -totalWidth,
      duration: testimonialCards.length * 5,
      repeat: -1,
      ease: "none"
    });

    // Pause on hover
    carousel.addEventListener('mouseenter', () => carouselAnimation.pause());
    carousel.addEventListener('mouseleave', () => carouselAnimation.play());

    // Badge animation
    gsap.fromTo(badge, 
      { scale: 0, rotation: -180 },
      {
        scale: 1,
        rotation: 0,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: badge,
          start: "top bottom",
          end: "bottom top",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Floating animation for badge
    gsap.to(badge, {
      y: -10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      delay: 1
    });

    return () => {
      carouselAnimation.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`text-xl ${index < rating ? 'text-yellow-400' : 'text-gray-400'}`}>
        ⭐
      </span>
    ));
  };

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6">
            What Our Members Say
          </h2>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Real stories from real people who transformed their financial lives
          </p>
        </div>

        {/* Trust Badge */}
        <div className="flex justify-center mb-16">
          <div ref={badgeRef}>
            <GlassMorphCard className="px-8 py-4" glowIntensity="high">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">🏆</div>
                <div>
                  <div className="text-2xl font-bold gradient-text">Trusted by 500+ Active Traders</div>
                  <div className="text-gray-300">Growing community of successful traders</div>
                </div>
              </div>
            </GlassMorphCard>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative overflow-hidden">
          <div ref={carouselRef} className="flex space-x-8">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-96">
                <GlassMorphCard className="p-6 h-full testimonial-card" glowIntensity="medium">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center space-x-4">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-[#00FF9D]"
                      />
                      <div>
                        <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
                        <p className="text-gray-400 text-sm">{testimonial.location}</p>
                        <div className="flex space-x-1 mt-1">
                          {renderStars(testimonial.rating)}
                        </div>
                      </div>
                    </div>
                    
                    {/* Testimonial Text */}
                    <p className="text-gray-300 leading-relaxed italic">
                      "{testimonial.text}"
                    </p>
                    
                    {/* Profit Badge */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                      <span className="text-sm text-gray-400">Monthly Profit</span>
                      <span className="text-[#00FF9D] font-bold text-lg">{testimonial.profit}</span>
                    </div>
                  </div>
                </GlassMorphCard>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Screenshots */}
        <div className="mt-16 text-center animate-on-scroll">
          <h3 className="text-2xl font-bold text-white mb-8">Live WhatsApp Group Activity</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <GlassMorphCard className="p-4" glowIntensity="low">
              <img 
                src="/images/whatsapp_chat_interface_blurred_mockup.jpg" 
                alt="WhatsApp Group Chat"
                className="w-full h-64 object-cover rounded-lg"
              />
              <p className="text-gray-300 mt-3 text-sm">Real-time trading signals</p>
            </GlassMorphCard>
            
            <GlassMorphCard className="p-4" glowIntensity="low">
              <img 
                src="/images/whatsapp_web_chat_interface_blurred_mockup_screenshot.jpg" 
                alt="Success Stories"
                className="w-full h-64 object-cover rounded-lg"
              />
              <p className="text-gray-300 mt-3 text-sm">Member success celebrations</p>
            </GlassMorphCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;