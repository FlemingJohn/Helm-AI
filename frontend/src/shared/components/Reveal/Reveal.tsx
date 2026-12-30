import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import type { RevealProps } from "../../interfaces/reveal";

export const Reveal = ({ children, delayStep = 0, className }: RevealProps) => {
  const { elementReference, isVisible } = useRevealOnScroll<HTMLDivElement>();
  const classNames = [
    "reveal-on-scroll",
    `reveal-delay-${delayStep}`,
    isVisible ? "reveal-on-scroll-visible" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={elementReference} className={classNames}>
      {children}
    </div>
  );
};
