export type SkeletonShape = "line" | "block" | "card";

export interface SkeletonProps {
  shape: SkeletonShape;
  count?: number;
}
