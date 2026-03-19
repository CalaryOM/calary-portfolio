import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
}

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const testimonials: Testimonial[] = [
    {
      name: 'Morgan Mwangi',
      role: 'CEO',
      company: 'RuralLink AI',
      image: '',
      quote: 'Cal transformed our entire digital presence. The new brand identity and website exceeded our expectations. Highly recommend!',
    },
    {
      name: 'Rogers Omollo',
      role: 'Director',
      company: 'Activate Action',
      image: '/Rogers-Omollo.jpg',
      quote: 'Working with Cal was a game-changer for our nonprofit. The website redesign increased our donations by 150%.',
    },
    {
      name: 'Clara Millicent',
      role: 'Programs Manager',
      company: 'Abide and Live',
      image: '/Clarah-Millicent.jpg',
      quote: 'The social media strategy Cal developed helped us grow our following from 1K to 50K in just 6 months. Incredible results!',
    },
    {
      name: 'David Kim',
      role: 'CTO',
      company: 'SecureFlow',
      image: '/avatar-4.jpg',
      quote: "Cal's cybersecurity expertise helped us identify and fix critical vulnerabilities. Professional, thorough, and highly skilled.",
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    const normalizedDiff = ((diff + testimonials.length) % testimonials.length);
    
    if (normalizedDiff === 0) {
      // Active card
      return {
        transform: 'translateX(0) translateZ(100px) scale(1.1)',
        opacity: 1,
        zIndex: 10,
      };
    } else if (normalizedDiff === 1 || normalizedDiff === -testimonials.length + 1) {
      // Next card
      return {
        transform: 'translateX(60%) translateZ(-100px) rotateY(-25deg) scale(0.9)',
        opacity: 0.5,
        zIndex: 5,
      };
    } else if (normalizedDiff === testimonials.length - 1 || normalizedDiff === -1) {
      // Previous card
      return {
        transform: 'translateX(-60%) translateZ(-100px) rotateY(25deg) scale(0.9)',
        opacity: 0.5,
        zIndex: 5,
      };
    } else {
      // Hidden cards
      return {
        transform: 'translateX(0) translateZ(-200px) scale(0.8)',
        opacity: 0,
        zIndex: 0,
      };
    }
  };

  return (
    <section 
      id="testimonials" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-900/5 via-transparent to-red-900/5 pointer-events-none" />

      <div className="relative w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            {/* Eyebrow */}
            <p 
              className={`text-red-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Testimonials
            </p>

            {/* Headline */}
            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              What Clients <span className="text-red-500">Say</span>
            </h2>
          </div>

          {/* Carousel */}
          <div 
            className={`relative h-[400px] lg:h-[450px] transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ 
              transitionDelay: '400ms',
              perspective: '1200px',
            }}
          >
            {/* Cards Container */}
            <div className="relative w-full h-full flex items-center justify-center">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.name}
                  className="absolute w-full max-w-2xl transition-all duration-500 ease-out"
                  style={{
                    ...getCardStyle(index),
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8 lg:p-10">
                    {/* Quote Icon */}
                    <Quote 
                      size={40} 
                      className="text-red-500/30 mb-6"
                      strokeWidth={1}
                    />

                    {/* Quote Text */}
                    <p className="text-lg lg:text-xl text-gray-300 leading-relaxed mb-8">
                      "{testimonial.quote}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-gray-700"
                      />
                      <div>
                        <h4 className="font-display text-lg text-white">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-white hover:border-red-500 hover:bg-red-500/10 transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex 
                        ? 'w-8 bg-red-500' 
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-white hover:border-red-500 hover:bg-red-500/10 transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
