import { HelmWheelMark } from "../../../../shared/components/SplashScreen/HelmWheelMark";
import { useGreeting } from "../../hooks/useGreeting";
import "../../styles/HomeHero.css";

export const HomeHero = () => {
  const greeting = useGreeting();

  return (
    <div className="home-hero">
      <span className="home-hero-mark">
        <HelmWheelMark motion="still" />
      </span>
      <h1 className="home-hero-greeting">{greeting}</h1>
      <p className="home-hero-question">What should Helm work on?</p>
    </div>
  );
};
