
import { useEffect, useRef, useState } from 'react';

export type AnimationTrigger = 'intersection' | 'scroll' | 'immediate';

export interface UseAnimationOptions {
  trigger?: AnimationTrigger;
  threshold?: number;
  rootMargin?: string;
  delay?: number;
  duration?: number;
  className?: string;
  staggerChildren?: boolean;
  staggerDelay?: number;
}

export const useAnimation = (options: UseAnimationOptions = {}) => {
  const {
    trigger = 'intersection',
    threshold = 0.1,
    rootMargin = '0px',
    delay = 0,
    staggerChildren = false,
    staggerDelay = 100,
    className = 'reveal'
  } = options;
  
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const currentRef = elementRef.current;
    
    if (!currentRef) return;
    
    if (trigger === 'immediate') {
      setTimeout(() => {
        setIsVisible(true);
        const elements = currentRef.querySelectorAll(`.${className}`);
        elements.forEach((el, index) => {
          setTimeout(() => {
            el.classList.add('active');
          }, delay + (staggerChildren ? index * staggerDelay : 0));
        });
      }, delay);
      
      return;
    }
    
    if (trigger === 'intersection') {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isVisible) {
              setIsVisible(true);
              
              const elements = currentRef.querySelectorAll(`.${className}`);
              elements.forEach((el, index) => {
                setTimeout(() => {
                  el.classList.add('active');
                }, delay + (staggerChildren ? index * staggerDelay : 0));
              });
            }
          });
        },
        { threshold, rootMargin }
      );
      
      observer.observe(currentRef);
      
      return () => {
        if (currentRef) {
          observer.unobserve(currentRef);
        }
      };
    }
    
    if (trigger === 'scroll') {
      const handleScroll = () => {
        if (!currentRef) return;
        
        const rect = currentRef.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight * 0.75 && rect.bottom >= 0;
        
        if (isInView && !isVisible) {
          setIsVisible(true);
          
          const elements = currentRef.querySelectorAll(`.${className}`);
          elements.forEach((el, index) => {
            setTimeout(() => {
              el.classList.add('active');
            }, delay + (staggerChildren ? index * staggerDelay : 0));
          });
        }
      };
      
      window.addEventListener('scroll', handleScroll);
      // Initial check
      handleScroll();
      
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [trigger, threshold, rootMargin, delay, isVisible, staggerChildren, staggerDelay, className]);
  
  return { elementRef, isVisible };
};
