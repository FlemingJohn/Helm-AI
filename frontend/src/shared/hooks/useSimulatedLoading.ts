import { useEffect, useState } from "react";

export const useSimulatedLoading = (durationInMilliseconds = 650) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), durationInMilliseconds);
    return () => window.clearTimeout(timer);
  }, [durationInMilliseconds]);

  return isLoading;
};
