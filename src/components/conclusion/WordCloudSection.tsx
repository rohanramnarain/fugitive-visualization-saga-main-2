
import { ReactNode } from 'react';
import WordCloud from '../WordCloud';

interface WordCloudSectionProps {
  words: Array<{
    text: string;
    value: number;
    color: string;
  }>;
  height?: number;
  className?: string;
  delayClass?: string;
}

const WordCloudSection = ({ 
  words, 
  height = 220, 
  className = "", 
  delayClass = "" 
}: WordCloudSectionProps) => {
  return (
    <WordCloud 
      words={words} 
      height={height} 
      className={`reveal ${delayClass} my-12 ${className}`}
    />
  );
};

export default WordCloudSection;
