
import { useEffect, useRef } from 'react';

interface Word {
  text: string;
  value: number;
  color: string;
}

interface WordCloudProps {
  words: Word[];
  width?: number;
  height?: number;
  className?: string;
}

const WordCloud = ({ words, width = 600, height = 300, className = "" }: WordCloudProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!canvasRef.current || words.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Set canvas dimensions
    canvas.width = width;
    canvas.height = height;
    
    // Sort words by value (largest first)
    const sortedWords = [...words].sort((a, b) => b.value - a.value);
    
    // Create a map to track placed words
    const placedAreas: {x: number, y: number, width: number, height: number}[] = [];
    
    // Place words
    sortedWords.forEach((word) => {
      const fontSize = Math.max(12, Math.min(60, word.value));
      ctx.font = `${fontSize}px Inter, sans-serif`;
      ctx.fillStyle = word.color;
      
      const textMetrics = ctx.measureText(word.text);
      const wordWidth = textMetrics.width;
      const wordHeight = fontSize;
      
      // Try to find a position for the word
      let placed = false;
      let attempts = 0;
      let x = 0;
      let y = 0;
      
      while (!placed && attempts < 200) {
        attempts++;
        
        // Generate random position
        x = Math.random() * (width - wordWidth);
        y = Math.random() * (height - wordHeight) + wordHeight * 0.8; // Ensure text doesn't go above canvas
        
        // Check overlap with existing words
        const overlaps = placedAreas.some(area => {
          return !(
            x + wordWidth + 5 < area.x || 
            x > area.x + area.width + 5 || 
            y - wordHeight - 5 > area.y || 
            y + 5 < area.y - area.height
          );
        });
        
        if (!overlaps) {
          placed = true;
          placedAreas.push({
            x, 
            y, 
            width: wordWidth, 
            height: wordHeight
          });
          
          // Draw the word
          ctx.fillText(word.text, x, y);
        }
      }
    });
    
  }, [words, width, height]);
  
  return (
    <div className={`glass rounded-2xl shadow-md overflow-hidden border border-blue-light/20 p-1 ${className}`}>
      <canvas 
        ref={canvasRef}
        style={{ width: '100%', height: 'auto' }}
        className="mx-auto"
      ></canvas>
    </div>
  );
};

export default WordCloud;
