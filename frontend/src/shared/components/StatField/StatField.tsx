import type { StatFieldProps } from "../../interfaces/statField";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/StatField.css";

export const StatField = ({ label, value, iconName, isMono = false, tone = "default" }: StatFieldProps) => {
  const valueClassNames = ["stat-field-value", isMono ? "stat-field-value-mono" : "", `stat-field-value-${tone}`].filter(Boolean).join(" ");

  return (
    <div className="stat-field">
      <p className="text-eyebrow stat-field-label">
        {iconName ? <StudioIcon name={iconName} size={12} /> : null}
        {label}
      </p>
      <p className={valueClassNames}>{value}</p>
    </div>
  );
};
