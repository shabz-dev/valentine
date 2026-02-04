import { useEffect, useState } from 'react';
import Hero from './sections/Hero';
import LoveLetter from './sections/LoveLetter';
import MemoryGallery from './sections/MemoryGallery';
import ReasonsWhy from './sections/ReasonsWhy';
import ValentineCard from './sections/ValentineCard';
import Footer from './sections/Footer';
import { Heart } from 'lucide-react';

function App() {
  const [showGrain, setShowGrain] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-romantic-white">
      {/* Grain overlay for filmic quality */}
      {showGrain && <div className="grain-overlay" />}

      {/* Progress indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-romantic-blush/30 z-50">
        <div 
          className="h-full bg-gradient-to-r from-romantic-passion to-romantic-deep transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating navigation hearts */}
      <nav className="fixed top-6 right-6 z-40 flex items-center gap-4">
        <button
          onClick={() => setShowGrain(!showGrain)}
          className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:scale-110"
          title="Toggle film grain effect"
        >
          <Heart className={`w-5 h-5 ${showGrain ? 'text-romantic-passion' : 'text-romantic-black/30'}`} fill={showGrain ? '#ef233c' : 'none'} />
        </button>
      </nav>

      {/* Main content */}
      <main>
        <Hero />
        <LoveLetter />
        <MemoryGallery />
        <ReasonsWhy />
        <ValentineCard />
        <Footer />
      </main>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 w-12 h-12 bg-romantic-passion text-white rounded-full flex items-center justify-center shadow-romantic-lg transition-all duration-500 z-40 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <Heart className="w-6 h-6 animate-heartbeat" fill="white" />
      </button>

      {/* Corner decorations */}
      <div className="fixed top-0 left-0 w-32 h-32 pointer-events-none z-30">
        <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-romantic-passion/10 rounded-tl-3xl" />
      </div>
      <div className="fixed bottom-0 right-0 w-32 h-32 pointer-events-none z-30">
        <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-romantic-passion/10 rounded-br-3xl" />
      </div>
    </div>
  );
}

export default App;
