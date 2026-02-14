import { useEffect, useState, useRef } from 'react';
import { Heart, Calendar, Camera, Music, Sparkles, ArrowDown, Pause, Play, Globe } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// Image data - all 28 photos
const images = [
  { src: '/images/IMG-20250430-WA0010.jpg', category: 'together', caption: 'Beautiful Moments' },
  { src: '/images/IMG-20250430-WA0014.jpg', category: 'her', caption: 'Elegant Beauty' },
  { src: '/images/IMG-20250430-WA0015.jpg', category: 'her', caption: 'Radiant Smile' },
  { src: '/images/IMG-20250430-WA0019.jpg', category: 'her', caption: 'Sweet Moments' },
  { src: '/images/IMG-20250430-WA0021.jpg', category: 'her', caption: 'Lovely Day' },
  { src: '/images/IMG-20250430-WA0028.jpg', category: 'her', caption: 'Gorgeous' },
  { src: '/images/Snapchat-114181245.jpg', category: 'her', caption: 'Stunning' },
  { src: '/images/Snapchat-222278676.jpg', category: 'him', caption: 'Handsome' },
  { src: '/images/Snapchat-249704600.jpg', category: 'together', caption: 'Together Forever' },
  { src: '/images/Snapchat-287990619.jpg', category: 'her', caption: 'Beautiful Soul' },
  { src: '/images/Snapchat-791715741.jpg', category: 'together', caption: 'Best Friends' },
  { src: '/images/Snapchat-797891526.jpg', category: 'together', caption: 'Love Birds' },
  { src: '/images/Snapchat-803665720.jpg', category: 'him', caption: 'My Everything' },
  { src: '/images/Snapchat-830587904.jpg', category: 'her', caption: 'Sunshine' },
  { src: '/images/Snapchat-852267978.jpg', category: 'together', caption: 'Perfect Pair' },
  { src: '/images/Snapchat-977904439.jpg', category: 'him', caption: 'My Love' },
  { src: '/images/Snapchat-992538372.jpg', category: 'her', caption: 'Elegant' },
  { src: '/images/Snapchat-1056320005.jpg', category: 'together', caption: 'Happy Moments' },
  { src: '/images/Snapchat-1058565579.jpg', category: 'him', caption: 'Charming' },
  { src: '/images/Snapchat-1137789223.jpg', category: 'her', caption: 'Night Beauty' },
  { src: '/images/Snapchat-1205085877.jpg', category: 'together', caption: 'Cute Together' },
  { src: '/images/Snapchat-1405710656.jpg', category: 'her', caption: 'Stunning Look' },
  { src: '/images/Snapchat-1598412598.jpg', category: 'together', caption: 'Special Day' },
  { src: '/images/Snapchat-1713865612.jpg', category: 'together', caption: 'Adorable' },
  { src: '/images/Snapchat-1895497776~2.jpg', category: 'her', caption: 'Traditional Beauty' },
  { src: '/images/Snapchat-1900654331.jpg', category: 'her', caption: 'Beach Beauty' },
  { src: '/images/Snapchat-1923868700.jpg', category: 'her', caption: 'Artistic' },
  { src: '/images/Snapchat-1923868700~4.jpg', category: 'her', caption: 'Dreamy' },
];

// Love reasons personalized for Afreen
const loveReasons = [
  { reason: 'Your Beautiful Smile', icon: '✨' },
  { reason: 'Your Kind Heart', icon: '💖' },
  { reason: 'Your Amazing Laugh', icon: '😊' },
  { reason: 'Your Support', icon: '🤗' },
  { reason: 'Your Intelligence', icon: '💫' },
  { reason: 'Your Caring Nature', icon: '💕' },
];

// Romantic song URL (instrumental)
const ROMANTIC_SONG_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

// Floating hearts component
const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      size: Math.random() * 20 + 10,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="floating-hearts">
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${Math.random() * 5 + 8}s`,
            width: heart.size,
            height: heart.size,
          }}
          fill="currentColor"
        />
      ))}
    </div>
  );
};

// Music Player Component
const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(ROMANTIC_SONG_URL);
    audioRef.current.loop = true;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          // Auto-play blocked, user needs to interact
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <button
      onClick={toggleMusic}
      className={`p-3 rounded-full transition-all ${
        isPlaying 
          ? 'bg-rose-500 text-white animate-pulse' 
          : 'bg-rose-100 text-rose-600 hover:bg-rose-200'
      }`}
      title={isPlaying ? 'Pause Music' : 'Play Romantic Music'}
    >
      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
    </button>
  );
};

// Hero Section
const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden">
      <FloatingHearts />
      
      <div className="container-romantic relative z-10 text-center px-4">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Heart className="w-16 h-16 mx-auto text-rose-500 animate-heartbeat mb-6" fill="currentColor" />
          
          <h2 className="font-script text-3xl md:text-5xl text-rose-600 mb-4">
            Happy Valentine&apos;s Day
          </h2>
          
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-gradient mb-6">
            Afreen
          </h1>
          
          <p className="font-body text-lg md:text-xl text-rose-700/80 max-w-2xl mx-auto mb-4">
            Every moment with you is a treasure. Every smile you give me lights up my world. 
            You are my everything.
          </p>
          
          <div className="flex items-center justify-center gap-2 mb-8 text-rose-600">
            <Globe className="w-5 h-5" />
            <span className="font-script text-xl">We met online on December 18, 2024</span>
          </div>
          
          <div className="photo-frame max-w-md mx-auto mb-10 animate-pulse-glow">
            <img 
              src="/images/Snapchat-791715741.jpg" 
              alt="Our Love" 
              className="w-full h-auto object-cover"
            />
          </div>
          
          <a 
            href="#gallery" 
            className="btn-romantic inline-flex items-center gap-2 text-lg"
          >
            <Camera className="w-5 h-5" />
            Our Memories
          </a>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-8 h-8 text-rose-500" />
        </div>
      </div>
    </section>
  );
};

// Love Counter Section
const LoveCounter = () => {
  const [counts, setCounts] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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
    // Set the meeting date: December 18, 2024
    const startDate = new Date('2024-12-18T00:00:00');
    
    const updateCounter = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setCounts({ days, hours, minutes, seconds });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  const CounterBox = ({ value, label }: { value: number; label: string }) => (
    <div className={`love-card p-6 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="text-4xl md:text-5xl font-bold text-rose-600 counter-number mb-2">
        {value.toString().padStart(2, '0')}
      </div>
      <div className="text-rose-500 font-medium">{label}</div>
    </div>
  );

  return (
    <section ref={sectionRef} className="section-padding gradient-romantic heart-bg">
      <div className="container-romantic">
        <div className="text-center mb-12">
          <Heart className="w-12 h-12 mx-auto text-rose-500 mb-4 animate-heartbeat" fill="currentColor" />
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gradient mb-4">
            Our Time Together
          </h2>
          <p className="font-script text-2xl text-rose-600 mb-2">
            Since December 18, 2024
          </p>
          <p className="text-rose-500 flex items-center justify-center gap-2">
            <Globe className="w-4 h-4" />
            Connected online, united in heart
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          <CounterBox value={counts.days} label="Days" />
          <CounterBox value={counts.hours} label="Hours" />
          <CounterBox value={counts.minutes} label="Minutes" />
          <CounterBox value={counts.seconds} label="Seconds" />
        </div>
      </div>
    </section>
  );
};

// Photo Gallery Section
const PhotoGallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  const filters = [
    { key: 'all', label: 'All Photos' },
    { key: 'together', label: 'Together' },
    { key: 'her', label: 'Afreen' },
    { key: 'him', label: 'Me' },
  ];

  return (
    <section ref={sectionRef} id="gallery" className="section-padding bg-white">
      <div className="container-romantic">
        <div className="text-center mb-12">
          <Camera className="w-12 h-12 mx-auto text-rose-500 mb-4" />
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gradient mb-4">
            Our Beautiful Memories
          </h2>
          <p className="font-script text-2xl text-rose-600 mb-8">
            Capturing moments of love with Afreen
          </p>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === f.key
                    ? 'bg-rose-500 text-white shadow-lg'
                    : 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className={`gallery-item break-inside-avoid transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-auto rounded-xl"
                loading="lazy"
              />
              <div className="gallery-overlay rounded-xl">
                <p className="text-white font-medium text-center">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Lightbox */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Selected"
              className="w-full h-auto rounded-2xl"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

// Love Letter Section
const LoveLetter = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <section ref={sectionRef} className="section-padding gradient-romantic">
      <div className="container-romantic">
        <div className={`max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="love-letter rounded-3xl p-8 md:p-12">
            <div className="text-center mb-8">
              <Sparkles className="w-10 h-10 mx-auto text-rose-500 mb-4" />
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-gradient mb-2">
                My Love Letter
              </h2>
              <p className="font-script text-xl text-rose-500">To My Afreen</p>
            </div>
            
            <div className="font-script text-xl md:text-2xl text-rose-800 leading-relaxed space-y-4">
              <p>
                My Dearest Afreen,
              </p>
              <p>
                From the moment we connected online on December 18, 2024, my world changed forever. 
                Distance couldn&apos;t stop our hearts from finding each other.
              </p>
              <p>
                Your smile brightens my darkest days, and your laughter is the sweetest melody 
                I&apos;ve ever heard. Every message, every call, every moment with you is a treasure 
                I hold close to my heart.
              </p>
              <p>
                You are my best friend, my partner, my everything. Even though we met online, 
                our connection feels more real than anything I&apos;ve ever known.
              </p>
              <p>
                Thank you for being you - for your kindness, your love, your patience, and your beautiful soul. 
                I promise to cherish you forever and always, no matter the distance.
              </p>
              <p className="text-right mt-8">
                Forever Yours,<br />
                <span className="text-rose-600 font-bold">With All My Love</span>
              </p>
            </div>
            
            <div className="flex justify-center mt-8">
              <Heart className="w-12 h-12 text-rose-500 animate-heartbeat" fill="currentColor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Reasons I Love You Section
const ReasonsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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
    <section ref={sectionRef} className="section-padding bg-white heart-bg">
      <div className="container-romantic">
        <div className="text-center mb-12">
          <Heart className="w-12 h-12 mx-auto text-rose-500 mb-4 animate-heartbeat" fill="currentColor" />
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gradient mb-4">
            Reasons I Love Afreen
          </h2>
          <p className="font-script text-2xl text-rose-600">
            Just a few of the infinite reasons
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loveReasons.map((item, index) => (
            <div
              key={index}
              className={`love-card p-8 text-center transition-all duration-700 hover:scale-105 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-heading text-xl font-semibold text-rose-700">
                {item.reason}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Final Message Section
const FinalMessage = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center gradient-sunset overflow-hidden">
      {/* Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ['#E91E63', '#FFD700', '#FF8A65', '#FCE4EC'][Math.floor(Math.random() * 4)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${Math.random() * 3 + 3}s`,
              }}
            />
          ))}
        </div>
      )}
      
      <FloatingHearts />
      
      <div className={`container-romantic relative z-10 text-center px-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <Heart className="w-20 h-20 mx-auto text-white mb-8 animate-heartbeat" fill="currentColor" />
        
        <h2 className="font-script text-4xl md:text-6xl text-white mb-6">
          I Love You Afreen
        </h2>
        
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 drop-shadow-lg">
          Forever & Always
        </h1>
        
        <p className="font-body text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10">
          You are my today and all of my tomorrows. 
          Thank you for being the most amazing person in my life.
        </p>
        
        <button
          onClick={triggerConfetti}
          className="bg-white text-rose-600 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-3 mx-auto"
        >
          <Heart className="w-6 h-6" fill="currentColor" />
          Click for Love
        </button>
        
        <div className="mt-16 flex justify-center gap-4">
          <Calendar className="w-8 h-8 text-white/80" />
          <Music className="w-8 h-8 text-white/80" />
          <Heart className="w-8 h-8 text-white/80" fill="currentColor" />
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => (
  <footer className="bg-rose-900 text-white py-8">
    <div className="container-romantic text-center">
      <Heart className="w-8 h-8 mx-auto mb-4 animate-heartbeat" fill="currentColor" />
      <p className="font-script text-xl mb-2">Made with Love for Afreen</p>
      <p className="text-rose-300 text-sm">Happy Valentine&apos;s Day 2025</p>
    </div>
  </footer>
);

// Main App
function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500" fill="currentColor" />
            <span className="font-script text-xl text-rose-700">Afreen &hearts;</span>
          </a>
          
          <div className="hidden md:flex items-center gap-6">
            <a href="#gallery" className="text-rose-700 hover:text-rose-500 transition-colors">Gallery</a>
            <a href="#" className="text-rose-700 hover:text-rose-500 transition-colors">Home</a>
          </div>
          
          <MusicPlayer />
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <HeroSection />
        <LoveCounter />
        <PhotoGallery />
        <LoveLetter />
        <ReasonsSection />
        <FinalMessage />
      </main>

      <Footer />
    </div>
  );
}

export default App;
