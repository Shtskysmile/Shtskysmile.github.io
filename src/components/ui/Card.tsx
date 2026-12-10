import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CardProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
}

export default function Card({ children, className = "", animate = true }: CardProps) {
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animate && !prefersReduced;

  return (
    <div
      className={`surface-panel p-6 transition-colors ${shouldAnimate ? "card-enter" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
