import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';

const LoveLetter = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [revealedLines, setRevealedLines] = useState(0);

  const letterContent = [
    "My Dearest Love,",
    "",
    "From the moment I met you, my world changed forever.",
    "You are the first thought in my mind every morning",
    "and the last before I drift into sleep.",
    "",
    "Your smile brightens even my darkest days,",
    "and your laughter is the melody my heart dances to.",
    "With you, every moment feels like a beautiful dream",
    "I never want to wake up from.",
    "",
    "Thank you for being my partner, my best friend,",
    "and the love of my life.",
    "I promise to cherish you, support you,",
    "and love you more with each passing day.",
    "",
    "Happy Valentine's Day, my love.",
    "",
    "Forever Yours,",
    "Your Valentine"
  ];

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

  useEffect(() => {
    if (isVisible && revealedLines < letterContent.length) {
      const timer = setTimeout(() => {
        setRevealedLines(prev => prev + 1);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isVisible, revealedLines, letterContent.length]);

  return (
    <section
      id="love-letter"
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 px-6 lg:px-16 flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f5f5f5 0%, #fae1dd 100%)' }}
    >
      {/* Floating rose decorations */}
      <div 
        className={`absolute left-0 top-1/4 w-48 lg:w-64 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}
        style={{ transitionDelay: '300ms' }}
      >
        <img 
          src="/rose-left.png" 
          alt="Rose decoration" 
          className="w-full h-auto animate-float"
          style={{ animationDelay: '0s' }}
        />
      </div>

      <div 
        className={`absolute right-0 top-1/3 w-48 lg:w-64 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}
        style={{ transitionDelay: '400ms' }}
      >
        <img 
          src="/rose-right.png" 
          alt="Rose decoration" 
          className="w-full h-auto animate-float"
          style={{ animationDelay: '1s' }}
        />
      </div>

      {/* Letter container */}
      <div 
        className={`relative max-w-2xl w-full bg-white/90 backdrop-blur-sm rounded-3xl shadow-soft-lg p-8 lg:p-16 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        style={{ 
          transitionDelay: '200ms',
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #fae1dd 31px, #fae1dd 32px)',
          lineHeight: '32px',
        }}
      >
        {/* Decorative hearts */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <Heart className="w-8 h-8 text-romantic-passion animate-heartbeat" fill="#ef233c" />
        </div>

        {/* Letter header */}
        <div className="text-center mb-8">
          <h2 className="font-display text-4xl lg:text-5xl text-romantic-black mb-2">
            My Dearest <span className="text-romantic-passion italic">Love</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 h-px bg-romantic-passion/30" />
            <Heart className="w-4 h-4 text-romantic-passion" fill="#ef233c" />
            <div className="w-12 h-px bg-romantic-passion/30" />
          </div>
        </div>

        {/* Letter content */}
        <div className="font-body text-lg text-romantic-black/80 leading-relaxed space-y-1">
          {letterContent.map((line, index) => (
            <p
              key={index}
              className={`transition-all duration-500 ${
                index < revealedLines 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-2'
              } ${
                line === '' ? 'h-4' : ''
              } ${
                line === 'My Dearest Love,' || line === 'Forever Yours,' || line === 'Your Valentine'
                  ? 'font-display text-xl text-romantic-black'
                  : ''
              } ${
                line === 'Happy Valentine\'s Day, my love.'
                  ? 'font-display text-2xl text-romantic-passion italic text-center py-4'
                  : ''
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Signature decoration */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-romantic-passion/30" />
          <Heart className="w-6 h-6 text-romantic-passion animate-pulse" fill="#ef233c" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-romantic-passion/30" />
        </div>

        {/* Wax seal decoration */}
        <div className="absolute -bottom-6 right-8 w-16 h-16 bg-romantic-passion rounded-full flex items-center justify-center shadow-romantic-lg">
          <Heart className="w-8 h-8 text-white" fill="white" />
        </div>
      </div>

      {/* Background floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-romantic-passion/5 animate-float"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              width: `${15 + Math.random() * 25}px`,
              height: `${15 + Math.random() * 25}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${5 + Math.random() * 3}s`,
            }}
            fill="currentColor"
          />
        ))}
      </div>
    </section>
  );
};

export default LoveLetter;
