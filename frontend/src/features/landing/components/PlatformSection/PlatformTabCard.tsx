import type { PlatformTabCardProps } from "../../interfaces/platform";

export const PlatformTabCard = ({ tab, isActive, onSelect }: PlatformTabCardProps) => (
  <button
    type="button"
    className={isActive ? "platform-tab-card platform-tab-card-active" : "platform-tab-card"}
    aria-pressed={isActive}
    onClick={onSelect}
  >
    <span className="platform-tab-card-kind">
      <span className="platform-tab-card-number">{tab.numberLabel}</span>
      {tab.kindLabel}
    </span>
    <span className="platform-tab-card-title">{tab.title}</span>
    <span className="platform-tab-card-description">{tab.description}</span>
    {isActive ? (
      <span className="platform-tab-card-progress">
        <span className="platform-tab-card-progress-fill" />
      </span>
    ) : null}
  </button>
);
