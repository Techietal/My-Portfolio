import { useState, useEffect, useRef } from 'react';

export const useScrollReveal = ({
  once = false,
  root = null,
  rootMargin = '0px',
  threshold = 0.1,
} = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (once) observer.unobserve(entry.target);
      } else if (!once) {
        setIsVisible(false);
      }
    }, {
      root,
      rootMargin,
      threshold,
    });

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [once, root, rootMargin, threshold]);

  return [elementRef, isVisible];
};
