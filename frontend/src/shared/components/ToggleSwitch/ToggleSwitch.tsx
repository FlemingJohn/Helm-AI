import type { ToggleSwitchProps } from "../../interfaces/pageFrame";
import "../../styles/ToggleSwitch.css";

export const ToggleSwitch = ({ label, isOn, onToggle }: ToggleSwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={isOn}
    aria-label={label}
    className={isOn ? "toggle-switch toggle-switch-on" : "toggle-switch"}
    onClick={onToggle}
  >
    <span className="toggle-switch-thumb" />
  </button>
);
