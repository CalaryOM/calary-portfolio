import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  image: string;
  title: string;
  category: string;
  link?: string;
  index: number;
  isVisible: boolean;
}

const ProjectCard = ({ image, title, category, link, index, isVisible }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const heights = [
    'h-[300px]',
    'h-[400px]',
    'h-[400px]',
    'h-[300px]',
    'h-[350px]',
    'h-[350px]',
    'h-[350px]',
  ];

  return (
    <div
      className={`group relative overflow-hidden rounded-lg transition-all duration-700 ${heights[index]} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={title}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
      </div>

      {/* Overlay */}
      <div 
        className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-500 ${
          isHovered ? 'opacity-90' : 'opacity-60'
        }`}
      />

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        {/* Category */}
        <span 
          className={`text-red-500 text-sm font-medium tracking-wider uppercase mb-2 transition-all duration-500 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {category}
        </span>

        {/* Title */}
        <h3 
          className={`font-display text-2xl lg:text-3xl text-white transition-all duration-500 ${
            isHovered ? 'translate-y-0' : 'translate-y-2'
          }`}
        >
          {title}
        </h3>

        {/* View Project Link */}
        <div 
          className={`flex items-center gap-2 mt-4 text-white/80 hover:text-red-500 transition-all duration-500 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          onClick={() => link && window.open(link, '_blank')}
          style={{ cursor: link ? 'pointer' : 'default' }}
        >
          <span className="text-sm font-medium">{link ? 'View Project' : 'Coming Soon'}</span>
          {link && <ExternalLink size={16} />}
        </div>
      </div>

      {/* Border */}
      <div 
        className={`absolute inset-0 rounded-lg border-2 transition-colors duration-500 pointer-events-none ${
          isHovered ? 'border-red-500' : 'border-transparent'
        }`}
      />
    </div>
  );
};

const Portfolio = () => {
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

  const projects = [
    {
      image: '/RurallinkAI.jpg.jpg',
      title: 'RuralLink AI',
      category: 'Brand Identity',
      link: 'https://rurallink.africa/',
    },
    {
      image: '/portfolio-2.jpg',
      title: 'Activate Action',
      category: 'Web Design & Social Media',
      link: 'https://activateaction.org',
    },
    {
      image: '/portfolio-3.jpg',
      title: 'SecureFlow',
      category: 'Cybersecurity Platform',
    },
    {
      image: '/portfolio-4.jpg',
      title: 'Urban Eats',
      category: 'Social Media Campaign',
    },
    {
      image: '/portfolio-5.jpg',
      title: 'TechStart Inc',
      category: 'Complete Rebrand',
    },
    {
      image: '/portfolio-6.jpg',
      title: 'Guardian Shield',
      category: 'Security Audit',
    },
    {
      image: '/AbideandLive-2.jpg.png',
      title: 'Abide and Live',
      category: 'Brand Kit Design',
    },
  ];

  return (
    <section 
      id="portfolio" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Background Accent */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-red-900/5 to-transparent pointer-events-none" />

      <div className="relative w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <p 
              className={`text-red-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              My Work
            </p>

            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Featured <span className="text-red-500">Projects</span>
            </h2>

            <p 
              className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              A selection of my recent work across design, development, and security
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                {...project}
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

export default Portfolio;