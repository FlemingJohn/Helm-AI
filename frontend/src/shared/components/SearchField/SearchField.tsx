import type { SearchFieldProps } from "../../interfaces/pageFrame";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/SearchField.css";

export const SearchField = ({ label, value, onChange }: SearchFieldProps) => (
  <label className="search-field">
    <StudioIcon name="search" />
    <input
      className="search-field-input"
      type="search"
      placeholder={label}
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </label>
);
