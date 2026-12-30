import type { TexturedBackdropProps } from "../../interfaces/texturedBackdrop";
import "../../styles/TexturedBackdrop.css";

export const TexturedBackdrop = ({ tone }: TexturedBackdropProps) => (
  <div className={`textured-backdrop textured-backdrop-${tone}`} aria-hidden="true">
    <span className="textured-backdrop-blob textured-backdrop-blob-first" />
    <span className="textured-backdrop-blob textured-backdrop-blob-second" />
    <span className="textured-backdrop-blob textured-backdrop-blob-third" />
    <span className="textured-backdrop-halftone" />
    <span className="textured-backdrop-grain" />
  </div>
);
