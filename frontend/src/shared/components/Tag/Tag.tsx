import type { TagProps } from "../../interfaces/tag";
import "../../styles/Tag.css";

export const Tag = ({ label, tone = "outline" }: TagProps) => <span className={`tag tag-${tone}`}>{label}</span>;
