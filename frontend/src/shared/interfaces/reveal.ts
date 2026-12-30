import type { ReactNode } from "react";

export type RevealDelayStep = 0 | 1 | 2 | 3;

export interface RevealProps {
  children: ReactNode;
  delayStep?: RevealDelayStep;
  className?: string;
}
