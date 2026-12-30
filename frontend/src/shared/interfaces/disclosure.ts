import type { ReactNode } from "react";

export interface DisclosureProps {
  summary: ReactNode;
  isOpenByDefault?: boolean;
  children: ReactNode;
}
