import { useEffect, useRef, useState } from 'react';
import { Heart, Sparkles, Star, Smile, Sun, Moon } from 'lucide-react';

interface Reason {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  backMessage: string;
}

const reasons: Reason[] = [
  {
    id: 1,
    title: 'Your Smile',
    description: 'It lights up my entire world',
    icon: <Smile className="w-8 h-8" />,
    backMessage: 'Your smile is the first thing I think of every morning',
  },
  {
    id: 2,
    title: 'Your Kindness',
    description: 'You have the biggest heart',
    icon: <Heart className="w-8 h-8" />,
    backMessage: 'Your kindness inspires me to be a better person',
  },
  {
    id: 3,
    title: 'Your Laugh',
    description: 'It\'s my favorite sound',
    icon: <Sparkles className="w-8 h-8" />,
    backMessage: 'I could listen to your laugh for eternity',
  },
  {
    id: 4,
    title: 'Your Support',
    description: 'You\'re always there for me',
    icon: <Star className="w-8 h-8" />,
    backMessage: 'With you by my side, I can conquer anything',
  },
  {
    id: 5,
    title: 'Your Warmth',
    description: 'You make every day brighter',
    icon: <Sun className="w-8 h-8" />,
    backMessage: 'Your warmth melts away all my worries',
  },
  {
    id: 6,
    title: 'Your Dreams',
    description: 'You inspire me to reach higher',
    icon: <Moon className="w-8 h-8" />,
    backMessage: 'I believe in your dreams as much as you do',
  },
];

const ReasonsWhy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scatteredPositions, setScatteredPositions] = useState<{x: number, y: number, rotation: number}[]>([]);

  useEffect(() => {
    // Generate random scattered positions
    const positions = reasons.map(() => ({
      x: (Math.random() - 0.5) * 100,
      y: (Math.random() - 0.5) * 60,
      rotation: (Math.random() - 0.5) * 10,
    }));
    setScatteredPositions(positions);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="reasons-why"
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 px-6 lg:px-16 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f5f5f5 0%, #fae1dd 100%)' }}
    >
      {/* Section header */}
      <div className="text-center mb-16">
        <div 
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          <Heart className="w-5 h-5 text-romantic-passion animate-heartbeat" fill="#ef233c" />
          <span className="font-body text-sm text-romantic-passion tracking-widest uppercase">
            Countless Reasons
          </span>
          <Heart className="w-5 h-5 text-romantic-passion animate-heartbeat" fill="#ef233c" style={{ animationDelay: '0.3s' }} />
        </div>
        
        <h2 
          className={`font-display text-4xl lg:text-6xl text-romantic-black mb-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          Reasons Why I <span className="text-romantic-passion italic">Love</span> You
        </h2>
        
        <p 
          className={`font-body text-lg text-romantic-black/60 max-w-xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          Hover over each card to discover what makes you so special
        </p>
      </div>

      {/* Cards grid */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.id}
              className={`flip-card h-72 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transitionDelay: `${300 + index * 100}ms`,
                transform: isVisible 
                  ? 'translate(0, 0) rotate(0deg)' 
                  : `translate(${scatteredPositions[index]?.x || 0}px, ${scatteredPositions[index]?.y || 0}px) rotate(${scatteredPositions[index]?.rotation || 0}deg)`,
              }}
            >
              <div className="flip-card-inner h-full">
                {/* Front */}
                <div className="flip-card-front bg-white rounded-2xl shadow-soft-lg p-6 flex flex-col items-center justify-center text-center border-2 border-transparent hover:border-romantic-passion/20 transition-colors">
                  <div className="w-16 h-16 bg-romantic-blush rounded-full flex items-center justify-center mb-4 text-romantic-passion">
                    {reason.icon}
                  </div>
                  <h3 className="font-display text-2xl text-romantic-black mb-2">
                    {reason.title}
                  </h3>
                  <p className="font-body text-romantic-black/60">
                    {reason.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-romantic-passion/50 text-sm">
                    <Sparkles className="w-4 h-4" />
                    <span className="font-body">Hover to reveal</span>
                  </div>
                </div>

                {/* Back */}
                <div className="flip-card-back bg-romantic-passion rounded-2xl shadow-romantic-lg p-6 flex flex-col items-center justify-center text-center">
                  <Heart className="w-10 h-10 text-white mb-4 animate-heartbeat" fill="white" />
                  <p className="font-display text-xl text-white italic mb-4">
                    {reason.backMessage}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-px bg-white/30" />
                    <Heart className="w-4 h-4 text-white/50" fill="white" />
                    <div className="w-8 h-px bg-white/30" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom message */}
      <div 
        className={`text-center mt-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        style={{ transitionDelay: '1000ms' }}
      >
        <p className="font-display text-2xl lg:text-3xl text-romantic-black/80 italic">
          "And these are just a few of the infinite reasons..."
        </p>
      </div>

      {/* Decorative floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-romantic-passion/10 animate-float"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${5 + Math.random() * 90}%`,
              width: `${10 + Math.random() * 20}px`,
              height: `${10 + Math.random() * 20}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
            fill="currentColor"
          />
        ))}
      </div>

      {/* Corner decorations */}
      <div className="absolute top-10 left-10 w-24 h-24 border-l-2 border-t-2 border-romantic-passion/20 rounded-tl-3xl" />
      <div className="absolute bottom-10 right-10 w-24 h-24 border-r-2 border-b-2 border-romantic-passion/20 rounded-br-3xl" />
    </section>
  );
};

export default ReasonsWhy;
