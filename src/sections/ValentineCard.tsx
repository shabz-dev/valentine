import { useEffect, useRef, useState, useCallback } from 'react';
import { Heart, Gift } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

const ValentineCard = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const createParticles = useCallback(() => {
    const newParticles: Particle[] = [];
    const colors = ['#ef233c', '#fae1dd', '#ffd700', '#ff6b8a', '#ffb3c1'];
    
    for (let i = 0; i < 50; i++) {
      const angle = (Math.PI * 2 * i) / 50 + Math.random() * 0.5;
      const velocity = 5 + Math.random() * 10;
      
      newParticles.push({
        id: i,
        x: 0,
        y: 0,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 5,
        size: 5 + Math.random() * 10,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    if (!isOpen || particles.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      setParticles(prevParticles => {
        const updatedParticles = prevParticles.map(particle => ({
          ...particle,
          x: particle.x + particle.vx,
          y: particle.y + particle.vy,
          vy: particle.vy + 0.3, // gravity
          vx: particle.vx * 0.98, // air resistance
        }));

        // Draw particles
        updatedParticles.forEach(particle => {
          ctx.save();
          ctx.translate(centerX + particle.x, centerY + particle.y);
          
          // Draw heart shape
          ctx.fillStyle = particle.color;
          ctx.beginPath();
          const size = particle.size;
          ctx.moveTo(0, -size / 4);
          ctx.bezierCurveTo(-size / 2, -size / 2, -size / 2, size / 4, 0, size / 2);
          ctx.bezierCurveTo(size / 2, size / 4, size / 2, -size / 2, 0, -size / 4);
          ctx.fill();
          
          ctx.restore();
        });

        // Remove particles that are off screen
        const visibleParticles = updatedParticles.filter(
          p => centerY + p.y < canvas.height + 100
        );

        if (visibleParticles.length === 0 && animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }

        return visibleParticles;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isOpen, particles.length]);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      createParticles();
    }
  };

  return (
    <section
      id="valentine-card"
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 px-6 lg:px-16 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fae1dd 0%, #ef233c 100%)' }}
    >
      {/* Section header */}
      <div className="text-center mb-12">
        <div 
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          <Gift className="w-6 h-6 text-white" />
          <span className="font-body text-sm text-white tracking-widest uppercase">
            A Special Surprise
          </span>
          <Gift className="w-6 h-6 text-white" />
        </div>
        
        <h2 
          className={`font-display text-4xl lg:text-6xl text-white mb-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          A Message <span className="italic">For You</span>
        </h2>
        
        <p 
          className={`font-body text-lg text-white/80 max-w-xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          Click the envelope to reveal your special Valentine's message
        </p>
      </div>

      {/* Envelope container */}
      <div 
        className={`relative transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
      >
        {/* Particle canvas */}
        <canvas
          ref={canvasRef}
          width={600}
          height={600}
          className="absolute inset-0 pointer-events-none z-20"
          style={{ transform: 'translate(-50%, -50%)', left: '50%', top: '50%' }}
        />

        {/* Envelope */}
        <div 
          className="relative cursor-pointer group"
          onClick={handleOpen}
        >
          {!isOpen ? (
            // Closed envelope
            <div className="relative transition-transform duration-500 group-hover:scale-105">
              <img 
                src="/envelope-closed.png" 
                alt="Closed envelope" 
                className="w-80 lg:w-96 h-auto drop-shadow-2xl"
              />
              
              {/* Click hint */}
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
                <span className="font-body text-white text-sm">Click to open</span>
                <Heart className="w-6 h-6 text-white animate-heartbeat" fill="white" />
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-white/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ) : (
            // Open envelope with message
            <div className="relative animate-scale-in">
              <img 
                src="/envelope-open.png" 
                alt="Open envelope" 
                className="w-80 lg:w-96 h-auto drop-shadow-2xl"
              />
              
              {/* Floating message card */}
              <div 
                className="absolute -top-32 left-1/2 -translate-x-1/2 w-64 bg-white rounded-xl shadow-2xl p-6 animate-fade-in-up"
                style={{ animationDelay: '300ms' }}
              >
                <div className="text-center">
                  <Heart className="w-8 h-8 text-romantic-passion mx-auto mb-3 animate-heartbeat" fill="#ef233c" />
                  <h3 className="font-display text-2xl text-romantic-black mb-2">
                    My Valentine
                  </h3>
                  <p className="font-body text-romantic-black/70 text-sm leading-relaxed">
                    You are my forever Valentine. 
                    Today and always, my heart belongs to you.
                  </p>
                  <div className="mt-4 pt-4 border-t border-romantic-passion/20">
                    <p className="font-display text-lg text-romantic-passion italic">
                      I Love You
                    </p>
                  </div>
                </div>
              </div>

              {/* Success message */}
              <div 
                className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-center animate-fade-in-up"
                style={{ animationDelay: '600ms' }}
              >
                <p className="font-display text-2xl text-white italic">
                  Happy Valentine's Day! 
                </p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Heart className="w-5 h-5 text-white animate-heartbeat" fill="white" />
                  <Heart className="w-6 h-6 text-white animate-heartbeat" fill="white" style={{ animationDelay: '0.2s' }} />
                  <Heart className="w-5 h-5 text-white animate-heartbeat" fill="white" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Background floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-white/10 animate-float"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${5 + Math.random() * 90}%`,
              width: `${15 + Math.random() * 30}px`,
              height: `${15 + Math.random() * 30}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
            fill="currentColor"
          />
        ))}
      </div>

      {/* Decorative rings */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-white/10 rounded-full animate-spin-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-white/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />
    </section>
  );
};

export default ValentineCard;
