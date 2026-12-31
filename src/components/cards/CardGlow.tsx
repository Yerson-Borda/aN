import type { PointerEvent } from "react";

/** Soft light that follows the cursor across a card. */
export const trackGlow = (e: PointerEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
};

const CardGlow = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(300px_circle_at_var(--glow-x,50%)_var(--glow-y,50%),color-mix(in_oklab,var(--foreground)_10%,transparent),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
  />
);

export default CardGlow;
