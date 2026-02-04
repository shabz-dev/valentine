import { useEffect, useRef, useState } from 'react';
import { Heart, Camera } from 'lucide-react';

interface Memory {
  id: number;
  image: string;
  caption: string;
  rotation: number;
}

const memories: Memory[] = [
  { id: 1, image: '/memory-1.jpg', caption: 'Sunset by the sea', rotation: -3 },
  { id: 2, image: '/memory-2.jpg', caption: 'Cozy mornings', rotation: 2 },
  { id: 3, image: '/memory-3.jpg', caption: 'Laughing together', rotation: -2 },
  { id: 4, image: '/memory-4.jpg', caption: 'Dancing the night away', rotation: 3 },
  { id: 5, image: '/memory-5.jpg', caption: 'Romantic dinners', rotation: -1 },
  { id: 6, image: '/memory-6.jpg', caption: 'Holding hands forever', rotation: 2 },
];

const MemoryGallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const container = scrollContainerRef.current;
      const scrollLeft = container.scrollLeft;
      const maxScroll = container.scrollWidth - container.clientWidth;
      const progress = maxScroll > 0 ? scrollLeft / maxScroll : 0;
      setScrollProgress(progress);
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <section
      id="memory-gallery"
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fae1dd 0%, #fff0f3 50%, #f5f5f5 100%)' }}
    >
      {/* Section header */}
      <div className="text-center mb-12 px-6">
        <div 
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          <Camera className="w-6 h-6 text-romantic-passion" />
          <span className="font-body text-sm text-romantic-passion tracking-widest uppercase">
            Our Memories
          </span>
          <Camera className="w-6 h-6 text-romantic-passion" />
        </div>
        
        <h2 
          className={`font-display text-4xl lg:text-6xl text-romantic-black mb-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          Our <span className="text-romantic-passion italic">Journey</span> Together
        </h2>
        
        <p 
          className={`font-body text-lg text-romantic-black/60 max-w-xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          Every moment with you is a treasure I hold close to my heart
        </p>
      </div>

      {/* Horizontal scroll gallery */}
      <div 
        ref={scrollContainerRef}
        className="flex gap-6 px-6 lg:px-16 pb-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
        style={{ 
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {/* Left spacer */}
        <div className="flex-shrink-0 w-4 lg:w-24" />
        
        {memories.map((memory, index) => (
          <div
            key={memory.id}
            className={`flex-shrink-0 snap-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ 
              transitionDelay: `${300 + index * 100}ms`,
            }}
          >
            <div 
              className="polaroid cursor-pointer"
              style={{ 
                transform: `rotate(${memory.rotation}deg)`,
                width: '280px',
              }}
            >
              <div className="relative overflow-hidden rounded-sm">
                <img
                  src={memory.image}
                  alt={memory.caption}
                  className="w-full h-80 object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="pt-4 pb-2 text-center">
                <div className="flex items-center justify-center gap-2">
                  <Heart className="w-4 h-4 text-romantic-passion" fill="#ef233c" />
                  <p className="font-display text-lg text-romantic-black italic">
                    {memory.caption}
                  </p>
                  <Heart className="w-4 h-4 text-romantic-passion" fill="#ef233c" />
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Right spacer */}
        <div className="flex-shrink-0 w-4 lg:w-24" />
      </div>

      {/* Scroll progress indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {memories.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              scrollProgress >= index / (memories.length - 1) 
                ? 'bg-romantic-passion w-6' 
                : 'bg-romantic-passion/30'
            }`}
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-romantic-passion/10 rounded-full animate-spin-slow" />
      <div className="absolute bottom-20 right-10 w-32 h-32 border border-romantic-passion/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />

      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-romantic-passion/10 animate-float"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${5 + Math.random() * 90}%`,
              width: `${15 + Math.random() * 20}px`,
              height: `${15 + Math.random() * 20}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
            fill="currentColor"
          />
        ))}
      </div>
    </section>
  );
};

export default MemoryGallery;
