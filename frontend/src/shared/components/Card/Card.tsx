import type { CardProps } from "../../interfaces/card";
import { IconTile } from "../IconTile/IconTile";
import "../../styles/Card.css";

export const Card = ({ title, eyebrow, iconName, iconTone = "neutral", action, children, className }: CardProps) => {
  const classNames = ["card", className].filter(Boolean).join(" ");
  const hasHeader = title !== undefined || eyebrow !== undefined || action !== undefined;

  return (
    <section className={classNames}>
      {hasHeader ? (
        <header className="card-header">
          <div className="card-heading">
            {iconName ? <IconTile iconName={iconName} tone={iconTone} size="small" isTinted={iconTone !== "neutral"} /> : null}
            <div>
              {eyebrow ? <p className="text-eyebrow card-eyebrow">{eyebrow}</p> : null}
              {title ? <h2 className="card-title">{title}</h2> : null}
            </div>
          </div>
          {action}
        </header>
      ) : null}
      {children}
    </section>
  );
};
