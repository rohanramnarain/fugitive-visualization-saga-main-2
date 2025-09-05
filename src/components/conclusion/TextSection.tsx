
import { ReactNode } from 'react';

interface TextSectionProps {
  children: ReactNode;
  className?: string;
  delayClass?: string;
}

const TextSection = ({ 
  children, 
  className = "", 
  delayClass = "" 
}: TextSectionProps) => {
  return (
    <div className={`glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal ${delayClass} shadow-md border border-blue-light/20 ${className}`}>
      {children}
    </div>
  );
};

export default TextSection;
