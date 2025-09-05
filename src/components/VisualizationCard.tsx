
import { useEffect, useRef, ReactNode } from 'react';

interface VisualizationCardProps {
  title: string;
  description: string;
  imageSrc?: string;
  className?: string;
  index: number;
  customContent?: ReactNode;
}

const VisualizationCard = ({ 
  title, 
  description, 
  imageSrc, 
  className = "",
  index,
  customContent
}: VisualizationCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);
  
  return (
    <div 
      ref={cardRef}
      className={`glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-500 reveal ${className}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="p-1">
        {customContent ? (
          <div className="p-4">{customContent}</div>
        ) : (
          <div className="overflow-hidden rounded-t-lg">
            <img 
              src={imageSrc} 
              alt={title} 
              className="w-full h-48 object-cover object-center hover:scale-105 transition-transform duration-700"
            />
          </div>
        )}
        
        <div className="p-5">
          <h3 className="text-lg font-semibold mb-2 text-blue-dark">{title}</h3>
          <p className="text-sm text-gray-dark">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default VisualizationCard;
