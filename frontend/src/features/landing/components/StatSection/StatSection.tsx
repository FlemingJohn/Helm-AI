import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import { statSegments } from "../../content/statContent";
import "../../styles/StatSection.css";

export const StatSection = () => (
  <section className="stat-section" id="stat">
    <Reveal className="stat-section-grid">
      <div className="stat-card-big">
        <TexturedBackdrop tone="teal" />
        <p className="stat-card-kicker">Our goal</p>
        <p className="stat-card-number">3x</p>
        <p className="stat-card-label">faster quotations</p>
      </div>

      <div className="stat-section-side">
        <div className="stat-card-text">
          <p className="stat-card-statement">
            Reading, pricing and rule checks happen side by side instead of one after another. Your team keeps the
            sign-off.
          </p>
          <span className="stat-card-tag">
            <StudioIcon name="cloud" size={13} />
            Runs on Google Cloud
          </span>
        </div>

        <div className="stat-card-segments">
          <p className="stat-card-segments-label">Built for marine engineering teams at</p>
          <div className="stat-card-segments-grid">
            {statSegments.map((segment) => (
              <span key={segment.label} className="stat-card-segment">
                <StudioIcon name={segment.iconName} size={16} />
                {segment.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);
