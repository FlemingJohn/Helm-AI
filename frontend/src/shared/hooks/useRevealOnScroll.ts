import { useEffect, useRef, useState } from "react";

export const useRevealOnScroll = <ElementType extends HTMLElement>() => {
  const elementReference = useRef<ElementType>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementReference.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries.some((entry) => entry.isIntersecting);
        if (isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { elementReference, isVisible };
};
