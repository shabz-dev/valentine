import { useEffect, useRef, useState } from 'react';
import { Heart, ChevronDown } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      setMousePosition({ x: x * 5, y: y * 5 });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const scrollToLetter = () => {
    const letterSection = document.getElementById('love-letter');
    if (letterSection) {
      letterSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden liquid-bg"
      style={{ perspective: '1000px' }}
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-romantic-passion/10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
            fill="currentColor"
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-screen px-6 lg:px-16 py-20 gap-8 lg:gap-16">
        {/* Text Content */}
        <div className="flex-1 max-w-xl text-center lg:text-left">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <Heart className="w-6 h-6 text-romantic-passion animate-heartbeat" fill="#ef233c" />
              <span className="text-romantic-passion font-body text-sm tracking-widest uppercase">
                Valentine's Day 2025
              </span>
              <Heart className="w-6 h-6 text-romantic-passion animate-heartbeat" fill="#ef233c" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>

          <h1 
            className={`font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-romantic-black leading-tight mb-4 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            Happy
            <br />
            <span className="text-romantic-passion italic">Valentine's</span>
            <br />
            Day
          </h1>

          <p 
            className={`font-body text-xl text-romantic-black/70 mb-2 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            To my one and only
          </p>

          <p 
            className={`font-display text-2xl italic text-romantic-black/60 mb-8 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            "Every love story is beautiful, but ours is my favorite."
          </p>

          <button
            onClick={scrollToLetter}
            className={`group relative inline-flex items-center gap-3 px-8 py-4 bg-romantic-passion text-white rounded-full font-body font-medium text-lg overflow-hidden transition-all duration-500 hover:shadow-romantic-lg hover:scale-105 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '500ms' }}
          >
            <span className="relative z-10">Open Your Gift</span>
            <Heart className="relative z-10 w-5 h-5 group-hover:animate-heartbeat" fill="currentColor" />
            <div className="absolute inset-0 bg-romantic-deep transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </button>
        </div>

        {/* Image */}
        <div 
          ref={imageRef}
          className={`flex-1 max-w-lg lg:max-w-xl transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}
          style={{
            transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          <div className="relative animate-breathe">
            {/* Decorative ring */}
            <div className="absolute -inset-4 border-2 border-romantic-passion/20 rounded-full animate-spin-slow" />
            <div className="absolute -inset-8 border border-romantic-passion/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
            
            {/* Image container */}
            <div className="relative rounded-3xl overflow-hidden shadow-romantic-lg">
              <img
                src="/hero-couple.jpg"
                alt="Loving couple"
                className="w-full h-auto object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-romantic-passion/20 to-transparent" />
            </div>

            {/* Floating heart decoration */}
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-romantic-passion rounded-full flex items-center justify-center shadow-romantic-lg animate-float">
              <Heart className="w-10 h-10 text-white" fill="white" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      >
        <span className="font-body text-sm text-romantic-black/50">Scroll to explore</span>
        <ChevronDown className="w-6 h-6 text-romantic-passion animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
