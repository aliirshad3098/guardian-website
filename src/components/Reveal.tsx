import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

export type RevealVariant = "fade" | "scale" | "blur" | "left" | "right";

/**
 * Hidden/visible class pairs per variant. Variants only touch
 * opacity/transform/filter (GPU-friendly). useReveal just flips a boolean
 * (and handles reduced motion); the variant decides how the CSS responds.
 */
const VARIANTS: Record<RevealVariant, { hidden: string; visible: string; transition: string }> = {
  fade: {
    hidden: "opacity-0 translate-y-6",
    visible: "opacity-100 translate-y-0",
    transition: "transition-[opacity,transform] duration-700 ease-out",
  },
  scale: {
    hidden: "opacity-0 scale-95",
    visible: "opacity-100 scale-100",
    transition: "transition-[opacity,transform] duration-700 ease-out",
  },
  blur: {
    hidden: "opacity-0 blur-md translate-y-3",
    visible: "opacity-100 blur-none translate-y-0",
    transition: "transition-[opacity,transform,filter] duration-700 ease-out",
  },
  left: {
    hidden: "opacity-0 -translate-x-8",
    visible: "opacity-100 translate-x-0",
    transition: "transition-[opacity,transform] duration-700 ease-out",
  },
  right: {
    hidden: "opacity-0 translate-x-8",
    visible: "opacity-100 translate-x-0",
    transition: "transition-[opacity,transform] duration-700 ease-out",
  },
};

/**
 * Reveal — wraps content that should animate into view on scroll.
 * Usage: <Reveal><section>...</section></Reveal>
 * For a staggered group (e.g. a grid of cards), pass `delayMs` per item.
 *
 * `variant` picks the entrance style: "fade" (default, fade + lift), "scale"
 * for cards/tiles, "blur" for emphasis moments, "left"/"right" for content
 * sliding in from a side (e.g. alternating image/text rows).
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  style,
  variant = "fade",
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  style?: CSSProperties;
  variant?: RevealVariant;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const v = VARIANTS[variant];

  return (
    <div
      ref={ref}
      className={`${v.transition} ${visible ? v.visible : v.hidden} ${className}`}
      style={{ ...style, transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}