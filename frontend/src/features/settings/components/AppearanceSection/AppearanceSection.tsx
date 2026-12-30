import { useState } from "react";
import { ToggleSwitch } from "../../../../shared/components/ToggleSwitch/ToggleSwitch";
import { useToggle } from "../../../../shared/hooks/useToggle";
import { themeOptions } from "../../content/settingsNavigation";
import type { ThemeChoice } from "../../interfaces/settings";
import { SettingsSectionHeading } from "../SettingsSectionHeading";
import "../../styles/AppearanceSection.css";

export const AppearanceSection = () => {
  const [themeChoice, setThemeChoice] = useState<ThemeChoice>("dark");
  const reduceMotion = useToggle(false);
  const compactSidebar = useToggle(false);

  return (
    <section>
      <SettingsSectionHeading title="Appearance" description="Choose how Helm looks on this device." />
      <div className="appearance-section-themes" role="radiogroup" aria-label="Theme">
        {themeOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={option.value === themeChoice}
            className="appearance-section-theme"
            onClick={() => setThemeChoice(option.value)}
          >
            <span className={`appearance-section-preview appearance-section-preview-${option.value}`}>
              <span className="appearance-section-preview-rail" />
              <span className="appearance-section-preview-panel" />
            </span>
            <span className="appearance-section-theme-label">
              <span className="appearance-section-radio" />
              {option.label}
            </span>
          </button>
        ))}
      </div>
      <div className="appearance-section-preferences">
        <div className="appearance-section-preference">
          <span>
            <span className="appearance-section-preference-title">Reduce motion</span>
            <span className="appearance-section-preference-description">Turn off non-essential animations</span>
          </span>
          <ToggleSwitch label="Reduce motion" isOn={reduceMotion.isOn} onToggle={reduceMotion.toggle} />
        </div>
        <div className="appearance-section-preference">
          <span>
            <span className="appearance-section-preference-title">Compact sidebar</span>
            <span className="appearance-section-preference-description">Show icons only</span>
          </span>
          <ToggleSwitch label="Compact sidebar" isOn={compactSidebar.isOn} onToggle={compactSidebar.toggle} />
        </div>
      </div>
    </section>
  );
};
