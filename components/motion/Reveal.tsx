import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Kept for call-site compatibility. The reveal is scroll-linked in CSS. */
  delay?: number;
  className?: string;
};

/**
 * Subtle fade-and-rise as a block scrolls into view. Pure CSS
 * (scroll-driven animation, see .reveal in globals.css), so it ships no
 * JavaScript. Browsers without support, and reduced-motion users, simply
 * see the content.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={`reveal ${className ?? ""}`}>{children}</div>;
}
