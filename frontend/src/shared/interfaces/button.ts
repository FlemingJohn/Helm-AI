import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "solid" | "glass" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}
