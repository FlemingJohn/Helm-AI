import { useEffect, useState } from "react";

export type SplashPhase = "showing" | "leaving" | "gone";

const seenKey = "helm-splash-seen";

const getStartingPhase = (): SplashPhase => (window.sessionStorage.getItem(seenKey) ? "gone" : "showing");

export const useSplashScreen = () => {
  const [phase, setPhase] = useState<SplashPhase>(getStartingPhase);

  useEffect(() => {
    if (phase !== "showing") {
      return;
    }
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showingTime = prefersReducedMotion ? 300 : 1600;
    const leaveTimer = window.setTimeout(() => setPhase("leaving"), showingTime);
    const goneTimer = window.setTimeout(() => {
      window.sessionStorage.setItem(seenKey, "true");
      setPhase("gone");
    }, showingTime + 500);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(goneTimer);
    };
  }, [phase]);

  return phase;
};
