import type { ButtonProps } from "../../interfaces/button";
import "../../styles/Button.css";

export const Button = ({ variant = "solid", children, className, type = "button", ...buttonAttributes }: ButtonProps) => {
  const classNames = ["button", `button-${variant}`, className].filter(Boolean).join(" ");

  return (
    <button type={type} className={classNames} {...buttonAttributes}>
      {children}
    </button>
  );
};
