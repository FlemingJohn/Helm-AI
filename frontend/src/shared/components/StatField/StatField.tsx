import type { StatFieldProps } from "../../interfaces/statField";
import "../../styles/StatField.css";

export const StatField = ({ label, value, isMono = false, tone = "default" }: StatFieldProps) => {
  const valueClassNames = ["stat-field-value", isMono ? "stat-field-value-mono" : "", `stat-field-value-${tone}`].filter(Boolean).join(" ");

  return (
    <div className="stat-field">
      <p className="text-eyebrow stat-field-label">{label}</p>
      <p className={valueClassNames}>{value}</p>
    </div>
  );
};
