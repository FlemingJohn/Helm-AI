import { useDismissOnOutsideClick } from "../../hooks/useDismissOnOutsideClick";
import type { ModalProps } from "../../interfaces/modal";
import "../../styles/Modal.css";

export const Modal = ({ label, size, onClose, children }: ModalProps) => {
  const dialogReference = useDismissOnOutsideClick<HTMLDivElement>(true, onClose);

  return (
    <div className={`modal-backdrop modal-backdrop-${size}`}>
      <div ref={dialogReference} className={`modal modal-${size}`} role="dialog" aria-modal="true" aria-label={label}>
        {children}
      </div>
    </div>
  );
};
