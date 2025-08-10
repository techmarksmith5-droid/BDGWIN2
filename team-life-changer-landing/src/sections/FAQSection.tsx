import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassMorphCard from '../components/GlassMorphCard';

gsap.registerPlugin(ScrollTrigger);

interface FAQ {
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs: FAQ[] = [
    {
      question: "क्या यह really zero loss strategy है?",
      answer: "हाँ, हमारी 8+ साल की proven strategy में risk management के साथ-साथ proper stop loss और position sizing का उपयोग करके losses को minimize किया जाता है। हमारे 95% signals profitable होते हैं।"
    },
    {
      question: "Daily कितना profit expect कर सकते हैं?",
      answer: "हमारे members average में 3-5% daily profit earn करते हैं। यह आपकी capital और risk appetite पर depend करता है। छोटी capital से भी आप consistent returns पा सकते हैं।"
    },
    {
      question: "Withdrawal में कोई problem तो नहीं?",
      answer: "बिल्कुल नहीं! हम केवल reputed और regulated platforms recommend करते हैं जहाँ withdrawal instant होती है। हमारे साथ कोई withdrawal issues नहीं हैं।"
    },
    {
      question: "क्या 24/7 support available है?",
      answer: "जी हाँ, हमारी expert team 24/7 available है। कोई भी doubt हो या technical help चाहिए, हम तुरंत help करते हैं। WhatsApp group में instant response मिलता है।"
    },
    {
      question: "Beginner के लिए suitable है?",
      answer: "बिल्कुल! हम complete guidance देते हैं - trading basics से लेकर advanced strategies तक। Step-by-step सिखाते हैं, कोई prior experience की जरूरत नहीं।"
    },
    {
      question: "Joining fees कितनी है?",
      answer: "WhatsApp group joining बिल्कुल FREE है! हमें आपकी success में ही अपनी success दिखती है। कोई hidden charges नहीं हैं।"
    },
    {
      question: "Signals का timing क्या है?",
      answer: "हम market hours के दौरान regular signals provide करते हैं। Pre-market analysis भी share करते हैं। आप अपने convenient time पर trade कर सकते हैं।"
    },
    {
      question: "क्या यह legal और safe है?",
      answer: "जी हाँ, यह completely legal है। हम educational और research-based signals provide करते हैं। SEBI guidelines के अनुसार यह एक legitimate activity है।"
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(section.querySelectorAll('.faq-item'),
      {
        opacity: 0,
        y: 50
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top bottom-=100",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            आपके सभी सवालों के जवाब यहाँ हैं
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <GlassMorphCard className="overflow-hidden" glowIntensity="low">
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
                >
                  <h3 className="text-lg sm:text-xl font-bold text-white pr-4">
                    {faq.question}
                  </h3>
                  <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#00FF9D] text-black font-bold transition-transform duration-300 ${openFAQ === index ? 'rotate-45' : ''}`}>
                    +
                  </div>
                </button>
                
                {/* Answer */}
                <div className={`overflow-hidden transition-all duration-300 ${openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-700 pt-4">
                      <p className="text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </GlassMorphCard>
            </div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <div className="text-center mt-16 animate-on-scroll">
          <GlassMorphCard className="p-8" glowIntensity="medium">
            <div className="space-y-6">
              <div className="text-4xl">🤔</div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Still Have Questions?
              </h3>
              <p className="text-lg text-gray-300">
                Join our WhatsApp group and get instant answers from our expert team
              </p>
              <button 
                onClick={() => window.open('https://chat.whatsapp.com/L8RzWQjtZ8dETEEBSQketw?mode=ac_t', '_blank')}
                className="ripple-btn bg-gradient-to-r from-[#00FF9D] to-[#00CC7E] text-black font-bold text-lg px-12 py-6 rounded-2xl shadow-2xl hover:shadow-[0_0_30px_rgba(0,255,157,0.4)] transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center space-x-3">
                  <span>💬</span>
                  <span>Ask Your Questions</span>
                </span>
              </button>
            </div>
          </GlassMorphCard>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;