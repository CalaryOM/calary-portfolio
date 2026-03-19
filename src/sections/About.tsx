import { useEffect, useRef, useState } from 'react';

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  isVisible: boolean;
}

const Counter = ({ end, suffix = '', duration = 1500, isVisible }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [end, duration, isVisible]);

  return (
    <span className="animate-counter-pulse">
      {count}{suffix}
    </span>
  );
};

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: 30, suffix: '+', label: 'Projects Completed' },
    { value: 6, suffix: '+', label: 'Happy Clients' },
    { value: 2, suffix: '+', label: 'Years Experience' },
    { value: 100, suffix: '%', label: 'Client Satisfaction' },
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-900/5 to-transparent pointer-events-none" />

      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Column - Image */}
            <div 
              className={`relative transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
              }`}
            >
              {/* Section Label */}
              <div 
                className={`absolute -left-4 lg:-left-12 top-0 transition-all duration-700 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                <span 
                  className="font-display text-sm tracking-[0.3em] text-gray-500"
                  style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                >
                  ABOUT ME
                </span>
              </div>

              {/* Image Container */}
              <div className="relative ml-8 lg:ml-0">
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src="/about-portrait.png"
                    alt="About O.M. Calary"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-red-500/30 rounded-lg -z-10" />
                <div className="absolute -top-4 -left-4 w-24 h-24 border border-gray-700 rounded-lg -z-10" />
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="space-y-8">
              {/* Headline */}
              <h2 
                className={`font-display text-4xl sm:text-5xl lg:text-6xl text-white transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                Crafting Digital
                <span className="text-red-500"> Excellence</span>
              </h2>

              {/* Paragraphs */}
              <div className="space-y-6 text-gray-400 leading-relaxed">
                <p 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: '600ms' }}
                >
                  I'm Cal, a multidisciplinary digital creator with expertise spanning web development, 
                  graphic design, cybersecurity, and social media management.
                </p>
                <p 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: '800ms' }}
                >
                  For non-profits, startups, and purpose-driven brands, I turn fragmented digital efforts 
                  into one powerful growth engine.
                </p>
                <p 
                  className={`text-white font-medium transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: '1000ms' }}
                >
                  Let's make pixels drive impact.
                </p>
              </div>

              {/* Stats */}
              <div 
                className={`grid grid-cols-2 gap-6 pt-8 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '1200ms' }}
              >
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label}
                    className="group p-6 border border-gray-800 rounded-lg hover:border-red-500/50 transition-all duration-300 hover:bg-red-500/5"
                    style={{ animationDelay: `${1600 + index * 100}ms` }}
                  >
                    <div className="font-display text-3xl lg:text-4xl text-white group-hover:text-red-500 transition-colors">
                      <Counter 
                        end={stat.value} 
                        suffix={stat.suffix} 
                        isVisible={isVisible}
                      />
                    </div>
                    <div className="text-sm text-gray-500 mt-2">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
