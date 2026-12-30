import { useSplashScreen } from "../../hooks/useSplashScreen";
import { HelmLogo } from "../HelmLogo/HelmLogo";
import "../../styles/SplashScreen.css";

export const SplashScreen = () => {
  const phase = useSplashScreen();

  if (phase === "gone") {
    return null;
  }

  return (
    <div className={`splash-screen splash-screen-${phase}`} role="status" aria-label="Loading Helm">
      <div className="splash-screen-mark">
        <span className="splash-screen-halo" />
        <HelmLogo variant="mark-dark" className="splash-screen-wheel" />
      </div>
      <p className="splash-screen-name">Helm</p>
      <span className="splash-screen-track">
        <span className="splash-screen-progress" />
      </span>
    </div>
  );
};
