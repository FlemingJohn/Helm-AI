import type { SettingsSectionHeadingProps } from "../interfaces/settings";

export const SettingsSectionHeading = ({ title, description }: SettingsSectionHeadingProps) => (
  <header className="settings-section-heading">
    <h1 className="settings-section-title">{title}</h1>
    <p className="settings-section-description">{description}</p>
  </header>
);
