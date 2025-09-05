
import { useAnimation } from '@/hooks/useAnimation';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subTitleRef = useRef<HTMLParagraphElement>(null);
  const { elementRef } = useAnimation({
    trigger: 'immediate',
    staggerChildren: true,
    staggerDelay: 300
  });
  
  useEffect(() => {
    // Animation for title
    if (titleRef.current) {
      titleRef.current.classList.add('animate-fade-in-up');
    }
    
    // Animation for subtitle with delay
    if (subTitleRef.current) {
      setTimeout(() => {
        subTitleRef.current?.classList.add('animate-fade-in-up');
      }, 300);
    }
    
    // Scroll down animation
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (titleRef.current) {
        titleRef.current.style.transform = `translateY(${scrollY * 0.2}px)`;
        titleRef.current.style.opacity = `${1 - scrollY / 500}`;
      }
      if (subTitleRef.current) {
        subTitleRef.current.style.transform = `translateY(${scrollY * 0.1}px)`;
        subTitleRef.current.style.opacity = `${1 - scrollY / 700}`;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  return (
    <div 
      ref={elementRef}
      className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 md:px-12 overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-blue-light/30 via-blue-light/20 to-transparent blur-3xl" />
      
      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 ref={titleRef} className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 opacity-0">
          AirDrop Cheating: A Case Study of<br />
          <span className="bg-gradient-to-r from-blue-dark via-blue to-blue-light bg-clip-text text-transparent">Fugitive Networks</span>
        </h1>
        
        <p ref={subTitleRef} className="text-lg md:text-xl text-gray-dark max-w-3xl mx-auto opacity-0">
          This report by <span className="font-bold">Rohan Ramnarain</span> presents a case study of how college students use Apple's AirDrop
          to share test answers covertly, showcasing the potential of peer-to-peer technologies
          to form hidden networks within academic institutions.
        </p>
        
        {/* CTA Button */}
        <div className="mt-12 opacity-0 animate-fade-in flex justify-center" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
          <button
            onClick={() => {
              window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
              });
            }}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-dark to-blue text-white flex items-center justify-center group hover:opacity-90 transition-all duration-300 shadow-md"
          >
            <span>Explore Findings</span>
            <svg
              className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </button>
        </div>
      </div>
      
      {/* AirDrop Icon */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center animate-fade-in" style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}>
        <div className="relative w-12 h-12">
          <svg 
            width="48" 
            height="48" 
            viewBox="0 0 48 48" 
            className="text-blue animate-pulse"
            fill="none"
          >
            {/* Concentric circles */}
            <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
            <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
            <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
            <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
            <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="1.5" opacity="0.9" />
            <circle cx="24" cy="24" r="2" fill="currentColor" />
            
            {/* Triangular cut-out at the bottom */}
            <path 
              d="M24 24 L14 38 L34 38 Z" 
              fill="white" 
              stroke="white" 
              strokeWidth="1.5" 
            />
          </svg>
          
          {/* Animated ping effect */}
          <div className="absolute inset-0 rounded-full">
            <div className="absolute inset-0 bg-blue/5 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
