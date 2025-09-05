
import { useAnimation, UseAnimationOptions } from './useAnimation';

export const useRevealAnimation = (options: UseAnimationOptions = {}) => {
  const { elementRef } = useAnimation({
    trigger: 'intersection',
    threshold: options.threshold || 0.1,
    rootMargin: options.rootMargin || '0px',
    className: 'reveal',
    staggerChildren: true,
    ...options
  });
  
  return { sectionRef: elementRef };
};
