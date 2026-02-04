import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full py-12 px-6 lg:px-16 overflow-hidden"
      style={{ background: '#1b1b1b' }}
    >
      <div 
        className={`max-w-4xl mx-auto text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      >
        {/* Main message */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <Heart className="w-6 h-6 text-romantic-passion animate-heartbeat" fill="#ef233c" />
          <span className="font-display text-2xl lg:text-3xl text-white">
            Made with love for you
          </span>
          <Heart className="w-6 h-6 text-romantic-passion animate-heartbeat" fill="#ef233c" style={{ animationDelay: '0.3s' }} />
        </div>

        {/* Subtitle */}
        <p className="font-body text-white/60 mb-6">
          Every pixel, every animation, every word was crafted with you in mind
        </p>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-romantic-passion/50" />
          <Heart className="w-4 h-4 text-romantic-passion/50" fill="#ef233c" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-romantic-passion/50" />
        </div>

        {/* Copyright */}
        <p className="font-body text-sm text-white/40">
          © 2025 Our Love Story • Happy Valentine's Day
        </p>

        {/* Heart decoration */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <Heart
              key={i}
              className="w-4 h-4 text-romantic-passion/30 animate-heartbeat"
              style={{ 
                animationDelay: `${i * 0.15}s`,
              }}
              fill="#ef233c"
            />
          ))}
        </div>
      </div>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-romantic-passion/5 to-transparent pointer-events-none" />

      {/* Floating hearts in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-romantic-passion/5 animate-float"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              width: `${10 + Math.random() * 20}px`,
              height: `${10 + Math.random() * 20}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${5 + Math.random() * 3}s`,
            }}
            fill="currentColor"
          />
        ))}
      </div>
    </footer>
  );
};

export default Footer;
