import { useEffect, useRef } from "react";

export const useDismissOnOutsideClick = <ElementType extends HTMLElement>(isOpen: boolean, onDismiss: () => void) => {
  const containerReference = useRef<ElementType>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const container = containerReference.current;
      if (container && event.target instanceof Node && !container.contains(event.target)) {
        onDismiss();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onDismiss();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onDismiss]);

  return containerReference;
};
