
import { ReactNode } from 'react';

interface SectionTitleProps {
  title: string;
  description: string;
  revealDelay?: number;
}

const SectionTitle = ({ title, description, revealDelay = 0 }: SectionTitleProps) => {
  const delayClass = revealDelay > 0 ? `reveal-delay-${revealDelay}` : '';
  
  return (
    <div className={`reveal ${delayClass} mb-8`}>
      <h3 className="text-xl font-semibold mb-4 text-blue-dark section-heading">{title}</h3>
      <p className="text-gray-dark">
        {description}
      </p>
    </div>
  );
};

export default SectionTitle;
