import { useEffect, useRef, useState } from 'react';
import { Twitter, Linkedin, Instagram, Dribbble, Heart } from 'lucide-react';

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Dribbble, href: '#', label: 'Dribbble' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer 
      ref={footerRef}
      className="relative py-16 bg-black overflow-hidden"
    >
      {/* Animated Border */}
      <div 
        className={`absolute top-0 left-0 right-0 h-px transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: 'linear-gradient(90deg, transparent, #ff0000, transparent)',
          backgroundSize: '200% 100%',
          animation: isVisible ? 'border-flow 3s linear infinite' : 'none',
        }}
      />

      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-8">
            {/* Logo */}
            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <span className="font-display text-3xl text-white">O.M. CALARY</span>
            </div>

            {/* Tagline */}
            <p 
              className={`text-gray-400 max-w-md transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              Let's make your brand unforgettable — one post at a time
            </p>

            {/* Social Links */}
            <div 
              className={`flex gap-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:border-red-500 hover:text-red-500 hover:scale-110 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>

            {/* Navigation Links */}
            <div 
              className={`flex flex-wrap justify-center gap-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '900ms' }}
            >
              {[
                { name: 'Home', href: '#home' },
                { name: 'About', href: '#about' },
                { name: 'Services', href: '#services' },
                { name: 'Portfolio', href: '#portfolio' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="text-sm text-gray-500 hover:text-white transition-colors underline-animate"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Divider */}
            <div className="w-full max-w-md h-px bg-gray-800" />

            {/* Copyright */}
            <div 
              className={`flex flex-col sm:flex-row items-center gap-2 text-sm text-gray-500 transition-all duration-700 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: '1100ms' }}
            >
              <span>© 2025 O.M. Calary. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-1">
                Made with <Heart size={14} className="text-red-500 fill-red-500" /> for digital excellence
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
