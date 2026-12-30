import { useState } from "react";
import { RadioMark } from "../../../../shared/components/RadioMark/RadioMark";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { SettingGroup } from "../../../../shared/components/SettingGroup/SettingGroup";
import { SettingRow } from "../../../../shared/components/SettingRow/SettingRow";
import { ToggleSwitch } from "../../../../shared/components/ToggleSwitch/ToggleSwitch";
import { useToggle } from "../../../../shared/hooks/useToggle";
import { themeOptions } from "../../content/settingsNavigation";
import type { ThemeChoice } from "../../interfaces/settings";
import "../../styles/AppearanceSection.css";

export const AppearanceSection = () => {
  const [themeChoice, setThemeChoice] = useState<ThemeChoice>("dark");
  const reduceMotion = useToggle(false);
  const compactSidebar = useToggle(false);

  return (
    <section>
      <SectionHeading title="Appearance" description="Choose how Helm looks on this device." size="large" />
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
              <RadioMark isSelected={option.value === themeChoice} />
              {option.label}
            </span>
          </button>
        ))}
      </div>
      <SettingGroup>
        <SettingRow
          title="Reduce motion"
          description="Turn off non-essential animations"
          control={<ToggleSwitch label="Reduce motion" isOn={reduceMotion.isOn} onToggle={reduceMotion.toggle} />}
        />
        <SettingRow
          title="Compact sidebar"
          description="Show icons only"
          control={<ToggleSwitch label="Compact sidebar" isOn={compactSidebar.isOn} onToggle={compactSidebar.toggle} />}
        />
      </SettingGroup>
    </section>
  );
};
