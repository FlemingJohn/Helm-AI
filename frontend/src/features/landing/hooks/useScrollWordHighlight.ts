import { useEffect, useRef, useState } from "react";

export const useScrollWordHighlight = (wordCount: number) => {
  const paragraphReference = useRef<HTMLParagraphElement>(null);
  const [highlightedWordCount, setHighlightedWordCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const paragraph = paragraphReference.current;
      if (!paragraph) {
        return;
      }

      const bounds = paragraph.getBoundingClientRect();
      const startPoint = window.innerHeight * 0.85;
      const endPoint = window.innerHeight * 0.35;
      const travelled = startPoint - bounds.top;
      const travelDistance = startPoint - endPoint + bounds.height;
      const progress = Math.min(Math.max(travelled / travelDistance, 0), 1);
      setHighlightedWordCount(Math.round(progress * wordCount));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [wordCount]);

  return { paragraphReference, highlightedWordCount };
};
