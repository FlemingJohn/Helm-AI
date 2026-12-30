import { useDismissOnOutsideClick } from "../../hooks/useDismissOnOutsideClick";
import type { PopoverProps } from "../../interfaces/appShell";
import "../../styles/Popover.css";

export const Popover = ({ isOpen, onClose, className, children }: PopoverProps) => {
  const containerReference = useDismissOnOutsideClick<HTMLDivElement>(isOpen, onClose);

  if (!isOpen) {
    return null;
  }

  return (
    <div ref={containerReference} className={`popover ${className}`} role="menu">
      {children}
    </div>
  );
};
