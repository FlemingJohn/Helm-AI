import type { RadioMarkProps } from "../../interfaces/layout";
import "../../styles/RadioMark.css";

export const RadioMark = ({ isSelected }: RadioMarkProps) => (
  <span className={isSelected ? "radio-mark radio-mark-selected" : "radio-mark"} aria-hidden="true" />
);
