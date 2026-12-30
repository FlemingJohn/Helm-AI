import type { SkeletonProps } from "../../interfaces/skeleton";
import "../../styles/Skeleton.css";

export const Skeleton = ({ shape, count = 1 }: SkeletonProps) => {
  const placeholders = Array.from({ length: count }, (_, index) => index);

  return (
    <span className={`skeleton-group skeleton-group-${shape}`} aria-hidden="true">
      {placeholders.map((placeholder) => (
        <span key={placeholder} className={`skeleton skeleton-${shape}`} />
      ))}
    </span>
  );
};
