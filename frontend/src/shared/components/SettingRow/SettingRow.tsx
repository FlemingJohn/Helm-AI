import type { SettingRowProps } from "../../interfaces/layout";
import "../../styles/SettingRow.css";

export const SettingRow = ({ title, description, control }: SettingRowProps) => (
  <div className="setting-row">
    <span>
      <span className="setting-row-title">{title}</span>
      {description ? <span className="setting-row-description">{description}</span> : null}
    </span>
    {control}
  </div>
);
