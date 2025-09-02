
import { useState, useEffect, useRef } from 'react';
import type { RefObject } from 'react';

export const useInView = <T extends HTMLElement,>(threshold: number = 0.1): [RefObject<T>, boolean] => {
  const [inView, setInView] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (node) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(node);
          }
        },
        { threshold }
      );
      observer.observe(node);
      
      return () => observer.disconnect();
    }
  }, [threshold]);

  return [ref, inView];
};
