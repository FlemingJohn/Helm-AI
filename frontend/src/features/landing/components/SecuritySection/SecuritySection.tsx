import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import { securityBadges, securityPoints } from "../../content/securityContent";
import "../../styles/SecuritySection.css";

export const SecuritySection = () => (
  <section className="security-section" id="security">
    <TexturedBackdrop tone="slate" />
    <span className="security-section-fade" />
    <div className="security-section-inner">
      <Reveal className="security-section-copy">
        <p className="text-eyebrow">Enterprise</p>
        <h2 className="security-section-title">Security and control, built in</h2>
        <p className="security-section-text">Agents open only what a run needs, and a person signs off the result.</p>
        <div className="security-section-badges">
          {securityBadges.map((badge) => (
            <span key={badge.title} className="security-badge">
              <span className="security-badge-title">{badge.title}</span>
              <span className="security-badge-subtitle">{badge.subtitle}</span>
            </span>
          ))}
        </div>
        <a className="security-section-link" href="#faq">
          Visit the trust centre
          <StudioIcon name="arrow-right" size={14} />
        </a>
      </Reveal>

      <Reveal delayStep={1} className="security-section-grid">
        {securityPoints.map((point) => (
          <article key={point.title} className="security-card">
            <span className="security-card-icon">
              <StudioIcon name={point.iconName} size={16} />
            </span>
            <h3 className="security-card-title">{point.title}</h3>
            <p className="security-card-description">{point.description}</p>
          </article>
        ))}
      </Reveal>
    </div>
  </section>
);
