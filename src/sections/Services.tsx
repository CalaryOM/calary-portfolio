import { useEffect, useRef, useState } from 'react';
import { Palette, Monitor, Shield, Share2 } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  items: string[];
  index: number;
  isVisible: boolean;
}

const ServiceCard = ({ icon: Icon, title, items, index, isVisible }: ServiceCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const rotations = [
    'hover:rotate-y-[-5deg]',
    'hover:rotate-y-[5deg]',
    'hover:rotate-y-[-5deg]',
    'hover:rotate-y-[5deg]',
  ];

  return (
    <div
      className={`group relative p-8 border border-gray-800 rounded-lg bg-dark-800/50 backdrop-blur-sm transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      } ${rotations[index]}`}
      style={{ 
        transitionDelay: `${index * 150}ms`,
        transformStyle: 'preserve-3d',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover Glow */}
      <div 
        className={`absolute inset-0 rounded-lg bg-red-500/5 transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Icon */}
      <div 
        className={`relative w-16 h-16 flex items-center justify-center rounded-lg border border-gray-700 mb-6 transition-all duration-500 ${
          isHovered ? 'border-red-500 bg-red-500/10 scale-110' : ''
        }`}
      >
        <Icon 
          size={28} 
          className={`transition-colors duration-500 ${
            isHovered ? 'text-red-500' : 'text-white'
          }`}
          strokeWidth={1.5}
        />
      </div>

      {/* Title */}
      <h3 className="font-display text-2xl text-white mb-4">{title}</h3>

      {/* Items */}
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li 
            key={i}
            className={`flex items-start gap-3 text-gray-400 text-sm transition-all duration-300 ${
              isHovered ? 'translate-x-2' : ''
            }`}
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>

      {/* Border Animation */}
      <div 
        className={`absolute inset-0 rounded-lg border-2 border-red-500 transition-all duration-500 pointer-events-none ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      />
    </div>
  );
};

const Services = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Palette,
      title: 'Brand Identity & Design',
      items: [
        'Logos that tell stories',
        'Visual systems (colors, fonts, graphics)',
        'Social media banners + profile kits',
      ],
    },
    {
      icon: Monitor,
      title: 'Web Design & UX',
      items: [
        'High-converting landing pages',
        'Portfolio sites (like this one!)',
        'E-commerce store optimization',
      ],
    },
    {
      icon: Shield,
      title: 'Cybersecurity & Protection',
      items: [
        'Security audits & assessments',
        'Vulnerability testing',
        'Data protection strategies',
      ],
    },
    {
      icon: Share2,
      title: 'Social Media Management',
      items: [
        'Strategy, content, analytics',
        'Community engagement',
        'Growth optimization',
      ],
    },
  ];

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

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
              What I Do
            </p>

            {/* Headline */}
            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              My Creative <span className="text-red-500">Services</span>
            </h2>

            {/* Description */}
            <p 
              className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              Comprehensive digital solutions tailored to elevate your brand
            </p>
          </div>

          {/* Services Grid */}
          <div 
            className="grid md:grid-cols-2 gap-6 lg:gap-8"
            style={{ perspective: '1500px' }}
          >
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
