
import { useEffect, useRef, useState } from 'react';

/**
 * Hook to handle chart animation when it comes into view
 * @returns An object with the ref to attach to the chart container and animation state
 */
export const useChartAnimation = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animate) {
            // Slight delay to make animation visible after component is in view
            setTimeout(() => {
              setAnimate(true);
            }, 300);
          }
        });
      },
      { 
        threshold: 0.2, // Trigger when 20% of the element is visible
        rootMargin: '0px 0px -10% 0px' // Adjust trigger area to account for mobile viewports
      }
    );
    
    if (chartRef.current) {
      observer.observe(chartRef.current);
    }
    
    return () => {
      if (chartRef.current) {
        observer.unobserve(chartRef.current);
      }
    };
  }, [animate]);
  
  return { chartRef, animate };
};
