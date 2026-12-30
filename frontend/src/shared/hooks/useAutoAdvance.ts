import { useEffect, useState } from "react";

export const useAutoAdvance = (itemCount: number, intervalInMilliseconds: number) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (itemCount <= 1) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % itemCount);
    }, intervalInMilliseconds);

    return () => window.clearTimeout(timer);
  }, [activeIndex, itemCount, intervalInMilliseconds]);

  const selectIndex = (index: number) => {
    setActiveIndex(index);
  };

  return { activeIndex, selectIndex };
};
