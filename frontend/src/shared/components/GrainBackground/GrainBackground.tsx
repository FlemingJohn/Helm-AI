import "../../styles/GrainBackground.css";

export const GrainBackground = () => (
  <div className="grain-background" aria-hidden="true">
    <div className="grain-background-layer grain-background-teal" />
    <div className="grain-background-layer grain-background-wine" />
    <div className="grain-background-layer grain-background-steel" />
    <div className="grain-background-dots" />
    <div className="grain-background-noise" />
    <div className="grain-background-fade" />
  </div>
);
