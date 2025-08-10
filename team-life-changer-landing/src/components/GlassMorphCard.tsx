import React, { ReactNode, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface GlassMorphCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glowIntensity?: 'low' | 'medium' | 'high';
}

const GlassMorphCard: React.FC<GlassMorphCardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  glowIntensity = 'medium'
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const glowClasses = {
    low: 'shadow-[0_0_20px_rgba(0,255,157,0.1)]',
    medium: 'shadow-[0_0_30px_rgba(0,255,157,0.2)]',
    high: 'shadow-[0_0_50px_rgba(0,255,157,0.3)]'
  };

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !hoverEffect) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      gsap.to(card, {
        rotationX: rotateX,
        rotationY: rotateY,
        transformPerspective: 1000,
        duration: 0.3,
        ease: "power2.out"
      });

      // Update glow position
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          x: x - 50,
          y: y - 50,
          opacity: 0.8,
          duration: 0.3
        });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.5,
        ease: "power2.out"
      });

      if (glowRef.current) {
        gsap.to(glowRef.current, {
          opacity: 0,
          duration: 0.3
        });
      }
    };

    const handleMouseEnter = () => {
      gsap.to(card, {
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out"
      });
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    card.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
      card.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [hoverEffect]);

  return (
    <div
      ref={cardRef}
      className={`
        relative overflow-hidden
        bg-gradient-to-br from-white/10 to-white/5
        backdrop-blur-xl backdrop-saturate-150
        border border-white/20
        rounded-2xl
        ${glowClasses[glowIntensity]}
        transition-all duration-300
        hover:border-[#00FF9D]/30
        ${className}
      `}
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.5)'
      }}
    >
      {/* Glow effect */}
      {hoverEffect && (
        <div
          ref={glowRef}
          className="absolute w-24 h-24 bg-[#00FF9D]/20 rounded-full blur-xl opacity-0 pointer-events-none"
          style={{ transform: 'translate(-50%, -50%)' }}
        />
      )}
      
      {/* Border glow */}
      <div 
        className="absolute inset-0 rounded-2xl opacity-50"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(0,255,157,0.1) 50%, transparent 70%)',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'subtract',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          padding: '1px'
        }}
      />
      
      {children}
    </div>
  );
};

export default GlassMorphCard;