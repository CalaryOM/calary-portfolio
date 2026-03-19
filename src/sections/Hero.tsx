import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Code, Palette, Shield, Share2 } from 'lucide-react';

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }

    const particles: Particle[] = [];
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
      });
    }

    let animationId: number;
    let frameCount = 0;

    const animate = () => {
      frameCount++;
      // Render every 2nd frame for performance (30fps)
      if (frameCount % 2 === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle, i) => {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.fill();

          // Draw connections (only check every 5th particle for performance)
          if (i % 5 === 0) {
            particles.slice(i + 1).forEach((other) => {
              const dx = particle.x - other.x;
              const dy = particle.y - other.y;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < 100) {
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(other.x, other.y);
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})`;
                ctx.stroke();
              }
            });
          }
        });
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const skillTags = [
    { icon: Code, label: 'Web Dev' },
    { icon: Palette, label: 'Design' },
    { icon: Shield, label: 'Security' },
    { icon: Share2, label: 'Social Media' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-black">
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="particle-canvas opacity-40" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-transparent to-red-900/5 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-12 py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-0 items-center max-w-7xl mx-auto">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <div 
              className={`overflow-hidden transition-all duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: '400ms' }}
            >
              <p className="text-red-500 font-medium tracking-[0.2em] uppercase text-sm">
                Digital Creator & Security Expert
              </p>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 
                className={`font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl text-white leading-none transition-all duration-700 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '600ms' }}
              >
                I'M
              </h1>
              <h1 
                className={`font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl text-red-500 leading-none transition-all duration-700 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '800ms' }}
              >
                CAL
              </h1>
              {/* Animated Underline */}
              <div 
                className={`h-1 bg-red-500 transition-all duration-500 ${
                  isLoaded ? 'w-24' : 'w-0'
                }`}
                style={{ transitionDelay: '1200ms' }}
              />
            </div>

            {/* Subheadline */}
            <p 
              className={`text-xl lg:text-2xl text-gray-300 font-light transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '1000ms' }}
            >
              Your all-in-one digital growth partner
            </p>

            {/* Description */}
            <p 
              className={`text-gray-400 max-w-lg leading-relaxed transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '1200ms' }}
            >
              I craft unified brand experiences-designing logos and websites that hook audiences, 
              securing digital assets, and running social strategies that convert.
            </p>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-wrap gap-4 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '1400ms' }}
            >
              <button 
                onClick={() => scrollToSection('#portfolio')}
                className="btn-primary group"
              >
                <span className="flex items-center gap-2">
                  View My Work
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button 
                onClick={() => scrollToSection('#contact')}
                className="btn-outline"
              >
                Get In Touch
              </button>
            </div>
          </div>

          {/* Right Column - Image & Skill Tags */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Hero Image */}
            <div 
              className={`relative transition-all duration-1000 ${
                isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              <div className="relative w-72 h-96 sm:w-80 sm:h-[28rem] lg:w-96 lg:h-[32rem] overflow-hidden">
                {/* Image Frame */}
                <div className="absolute inset-0 border border-gray-800 rounded-lg" />
                <img
                  src="/hero-portrait.png"
                  alt="O.M. Calary"
                  className="w-full h-full object-cover rounded-lg"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-lg" />
              </div>

              {/* Floating Skill Tags */}
              {skillTags.map((tag, index) => {
                const positions = [
                  'top-0 -left-4 lg:-left-8',
                  'top-1/4 -right-4 lg:-right-8',
                  'bottom-1/4 -left-4 lg:-left-8',
                  'bottom-0 -right-4 lg:-right-8',
                ];
                const delays = ['0s', '0.5s', '1s', '1.5s'];
                
                return (
                  <div
                    key={tag.label}
                    className={`absolute ${positions[index]} transition-all duration-700 ${
                      isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                    }`}
                    style={{ 
                      transitionDelay: `${2000 + index * 150}ms`,
                      animation: isLoaded ? `float ${4 + index}s ease-in-out infinite` : 'none',
                      animationDelay: delays[index],
                    }}
                  >
                    <div className="flex items-center gap-2 bg-black/80 backdrop-blur-sm border border-gray-700 rounded-full px-4 py-2 hover:border-red-500 transition-colors">
                      <tag.icon size={16} className="text-red-500" />
                      <span className="text-sm font-medium text-white whitespace-nowrap">{tag.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
