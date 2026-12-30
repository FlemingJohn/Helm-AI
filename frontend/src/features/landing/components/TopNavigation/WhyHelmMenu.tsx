import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import type { NavigationMenuPanelProps } from "../../interfaces/navigation";

export const WhyHelmMenu = ({ menu, onSelectTarget }: NavigationMenuPanelProps) => (
  <div className="navigation-menu-inner navigation-menu-why">
    <p className="text-eyebrow menu-group-label">Why Helm</p>
    <div className="why-menu-cards">
      {menu.audiences?.map((audience) => (
        <button key={audience.id} type="button" className="why-menu-card" onClick={() => onSelectTarget("agents")}>
          <TexturedBackdrop tone={audience.tone} />
          <span className="why-menu-card-mark">
            <StudioIcon name={audience.iconName} size={26} />
          </span>
          <span className="why-menu-card-copy">
            <span className="why-menu-card-title">{audience.title}</span>
            <span className="why-menu-card-description">{audience.description}</span>
          </span>
        </button>
      ))}
    </div>
    <div className="why-menu-badges">
      {menu.trustBadges?.map((badge) => (
        <div key={badge.title} className="why-menu-badge">
          <span className="why-menu-badge-icon">
            <StudioIcon name={badge.iconName} size={18} />
          </span>
          <span>
            <span className="why-menu-badge-title">{badge.title}</span>
            <span className="why-menu-badge-description">{badge.description}</span>
          </span>
        </div>
      ))}
    </div>
  </div>
);
