import { useEffect, useState } from "react";

export const useCheckAgain = (onFinished: () => void) => {
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (!isChecking) {
      return;
    }
    const timer = window.setTimeout(() => {
      setIsChecking(false);
      onFinished();
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [isChecking, onFinished]);

  return { isChecking, startCheck: () => setIsChecking(true) };
};
