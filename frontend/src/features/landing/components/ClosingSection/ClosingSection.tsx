import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import "../../styles/ClosingSection.css";

export const ClosingSection = () => {
  const navigate = useNavigate();

  return (
    <section className="closing-section" id="closing">
      <div className="closing-section-glow" aria-hidden="true" />
      <Reveal className="closing-section-content">
        <h2 className="closing-section-title">
          <span>
            Put your next quote on Helm<span className="text-signal-stop">.</span>
          </span>
          <span className="closing-section-title-muted">Your team still makes the call.</span>
        </h2>
        <div className="closing-section-actions">
          <Button variant="solid" onClick={() => navigate("/studio")}>
            Open studio
          </Button>
          <Button variant="glass">Book a demo</Button>
        </div>
      </Reveal>
    </section>
  );
};
