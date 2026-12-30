import { useEffect, useRef, useState } from "react";

const characterIntervalInMilliseconds = 38;
const pauseBeforeRestartInMilliseconds = 4200;

export const useTypedText = (fullText: string) => {
  const containerReference = useRef<HTMLDivElement>(null);
  const [typedLength, setTypedLength] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = containerReference.current;
    if (!container) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];
        if (firstEntry) {
          setIsVisible(firstEntry.isIntersecting);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) {
      return;
    }
    const isComplete = typedLength >= fullText.length;
    const waitTime = isComplete ? pauseBeforeRestartInMilliseconds : characterIntervalInMilliseconds;
    const timer = window.setTimeout(() => {
      setTypedLength(isComplete ? 0 : typedLength + 1);
    }, waitTime);
    return () => window.clearTimeout(timer);
  }, [isVisible, typedLength, fullText]);

  return { containerReference, typedText: fullText.slice(0, typedLength), isComplete: typedLength >= fullText.length };
};
