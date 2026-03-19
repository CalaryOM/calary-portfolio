import { useEffect, useRef, useState } from 'react';
import { 
  Code, Palette, Layout, Figma, 
  Shield, Lock, Server, 
  Share2, TrendingUp, BarChart3,
  FileCode, Database, Globe
} from 'lucide-react';

interface SkillOrbitalProps {
  icon: React.ElementType;
  label: string;
  angle: number;
  radius: number;
  isVisible: boolean;
  delay: number;
}

const SkillOrbital = ({ icon: Icon, label, angle, radius, isVisible, delay }: SkillOrbitalProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;

  return (
    <div
      className={`absolute transition-all duration-700 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
      }`}
      style={{ 
        transitionDelay: `${delay}ms`,
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: 'translate(-50%, -50%)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={`flex flex-col items-center gap-2 p-4 rounded-full bg-dark-800 border border-gray-700 transition-all duration-300 ${
          isHovered ? 'border-red-500 bg-red-500/10 scale-110' : ''
        }`}
      >
        <Icon 
          size={20} 
          className={`transition-colors duration-300 ${isHovered ? 'text-red-500' : 'text-gray-400'}`}
        />
        <span className="text-xs text-gray-500 whitespace-nowrap">{label}</span>
      </div>
    </div>
  );
};

interface ProgressBarProps {
  label: string;
  percentage: number;
  isVisible: boolean;
  delay: number;
}

const ProgressBar = ({ label, percentage, isVisible, delay }: ProgressBarProps) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-white font-medium">{label}</span>
        <span className="text-red-500 font-display text-lg">{percentage}%</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <div 
          className={`h-full bg-red-600 rounded-full transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ 
            width: isVisible ? `${percentage}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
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

  const innerSkills = [
    { icon: Code, label: 'Web Dev', angle: 0 },
    { icon: Palette, label: 'Design', angle: 60 },
    { icon: Layout, label: 'UI/UX', angle: 120 },
    { icon: Figma, label: 'Branding', angle: 180 },
    { icon: Shield, label: 'Security', angle: 240 },
    { icon: Share2, label: 'Social', angle: 300 },
  ];

  const outerSkills = [
    { icon: FileCode, label: 'React', angle: 30 },
    { icon: Database, label: 'Node.js', angle: 75 },
    { icon: Lock, label: 'Python', angle: 120 },
    { icon: Server, label: 'Figma', angle: 165 },
    { icon: Globe, label: 'Photoshop', angle: 210 },
    { icon: TrendingUp, label: 'Illustrator', angle: 255 },
    { icon: BarChart3, label: 'SEO', angle: 300 },
    { icon: Code, label: 'Analytics', angle: 345 },
  ];

  const progressSkills = [
    { label: 'Web Development', percentage: 95 },
    { label: 'Graphic Design', percentage: 90 },
    { label: 'UI/UX Design', percentage: 88 },
    { label: 'Cybersecurity', percentage: 85 },
    { label: 'Social Media', percentage: 92 },
    { label: 'Brand Strategy', percentage: 87 },
  ];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/5 via-transparent to-red-900/5 pointer-events-none" />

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
              Expertise
            </p>

            {/* Headline */}
            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Skills & <span className="text-red-500">Capabilities</span>
            </h2>
          </div>

          {/* Skills Display */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Orbital Skills */}
            <div 
              className={`relative h-[400px] lg:h-[500px] transition-all duration-1000 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              {/* Center */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                <span className="font-display text-xl text-red-500">CORE</span>
              </div>

              {/* Inner Ring */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-gray-800" />
              {innerSkills.map((skill, index) => (
                <SkillOrbital
                  key={skill.label}
                  {...skill}
                  radius={100}
                  isVisible={isVisible}
                  delay={600 + index * 80}
                />
              ))}

              {/* Outer Ring */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-gray-800/50" />
              {outerSkills.map((skill, index) => (
                <SkillOrbital
                  key={skill.label}
                  {...skill}
                  radius={175}
                  isVisible={isVisible}
                  delay={1000 + index * 60}
                />
              ))}
            </div>

            {/* Progress Bars */}
            <div 
              className={`space-y-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              {progressSkills.map((skill, index) => (
                <ProgressBar
                  key={skill.label}
                  {...skill}
                  isVisible={isVisible}
                  delay={800 + index * 100}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
