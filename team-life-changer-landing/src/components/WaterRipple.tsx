import React, { useRef, useEffect, useMemo } from 'react';
import { gsap } from 'gsap';

interface RipplePoint {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  id: number;
}

const WaterRipple: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<RipplePoint[]>([]);
  const animationRef = useRef<number>();
  const mouseRef = useRef({ x: 0, y: 0 });
  const lastRippleTime = useRef(0);

  // Performance-optimized ripple creation
  const createRipple = useMemo(() => {
    let rippleId = 0;
    return (x: number, y: number) => {
      const now = Date.now();
      if (now - lastRippleTime.current < 100) return; // Throttle ripple creation
      lastRippleTime.current = now;

      const ripple: RipplePoint = {
        x,
        y,
        radius: 0,
        opacity: 0.8,
        id: rippleId++
      };

      ripplesRef.current.push(ripple);

      // Animate ripple with GSAP
      gsap.to(ripple, {
        radius: 300,
        opacity: 0,
        duration: 2,
        ease: "power2.out",
        onComplete: () => {
          ripplesRef.current = ripplesRef.current.filter(r => r.id !== ripple.id);
        }
      });
    };
  }, []);

  // Handle mouse movement
  const handleMouseMove = useMemo(() => {
    let lastMove = 0;
    return (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastMove < 50) return; // Throttle mouse events
      lastMove = now;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };

      // Create ripple on movement (occasionally)
      if (Math.random() < 0.1) {
        createRipple(mouseRef.current.x, mouseRef.current.y);
      }
    };
  }, [createRipple]);

  // Handle touch events for mobile (without preventing scroll)
  const handleTouchMove = useMemo(() => {
    return (e: TouchEvent) => {
      // Only prevent default for specific touch interactions, not scrolling
      const canvas = canvasRef.current;
      if (!canvas || !e.touches[0]) return;

      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      mouseRef.current = { x, y };
      
      // Create ripple less frequently on mobile to avoid performance issues
      if (Math.random() < 0.05) {
        createRipple(x, y);
      }
    };
  }, [createRipple]);

  // Animation loop
  const animate = useMemo(() => {
    return () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0.95)');
      gradient.addColorStop(0.5, 'rgba(0, 20, 10, 0.9)');
      gradient.addColorStop(1, 'rgba(0, 40, 20, 0.85)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw ripples
      ripplesRef.current.forEach(ripple => {
        if (ripple.opacity <= 0) return;

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        
        // Create ripple gradient
        const rippleGradient = ctx.createRadialGradient(
          ripple.x, ripple.y, 0,
          ripple.x, ripple.y, ripple.radius
        );
        rippleGradient.addColorStop(0, `rgba(0, 255, 157, ${ripple.opacity * 0.1})`);
        rippleGradient.addColorStop(0.5, `rgba(0, 255, 157, ${ripple.opacity * 0.05})`);
        rippleGradient.addColorStop(1, `rgba(0, 255, 157, 0)`);
        
        ctx.fillStyle = rippleGradient;
        ctx.fill();

        // Add ripple border
        ctx.strokeStyle = `rgba(0, 255, 157, ${ripple.opacity * 0.3})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Add ambient glow around mouse
      if (mouseRef.current.x > 0 && mouseRef.current.y > 0) {
        ctx.beginPath();
        ctx.arc(mouseRef.current.x, mouseRef.current.y, 100, 0, Math.PI * 2);
        const glowGradient = ctx.createRadialGradient(
          mouseRef.current.x, mouseRef.current.y, 0,
          mouseRef.current.x, mouseRef.current.y, 100
        );
        glowGradient.addColorStop(0, 'rgba(0, 255, 157, 0.1)');
        glowGradient.addColorStop(1, 'rgba(0, 255, 157, 0)');
        ctx.fillStyle = glowGradient;
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };
  }, []);

  // Resize handler
  const handleResize = useMemo(() => {
    return () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set initial canvas size
    handleResize();

    // Start animation
    animate();

    // Add event listeners
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('resize', handleResize);
    
    // Create initial ambient ripples
    const createAmbientRipples = () => {
      if (ripplesRef.current.length < 3) {
        createRipple(
          Math.random() * canvas.width,
          Math.random() * canvas.height
        );
      }
    };
    
    const ambientInterval = setInterval(createAmbientRipples, 3000);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      clearInterval(ambientInterval);
    };
  }, [animate, handleMouseMove, handleTouchMove, handleResize, createRipple]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ background: 'linear-gradient(180deg, #000000 0%, #001a0a 50%, #002814 100%)' }}
    />
  );
};

export default WaterRipple;