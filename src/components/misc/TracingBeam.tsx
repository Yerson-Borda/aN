"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A light that travels down the timeline rail as the page scrolls.
 * Sits behind the timeline nodes and uses the theme's foreground colour.
 */
const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = root.getBoundingClientRect();
      // 0 when the list's top is low on screen, 1 once its end has passed
      const progress = (window.innerHeight * 0.75 - top) / height;
      root.style.setProperty(
        "--beam",
        String(Math.min(1, Math.max(0, progress))),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    return () => {
      window.removeEventListener("scroll", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-3.5 z-[1] w-px sm:left-4 motion-reduce:hidden"
      >
        {/* Lit part of the rail */}
        <div className="absolute inset-x-0 top-0 h-[calc(var(--beam,0)*100%)] bg-gradient-to-b from-transparent via-foreground/30 to-foreground/70" />
        {/* Glowing head */}
        <div className="absolute left-1/2 top-[calc(var(--beam,0)*100%)] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-[0_0_12px_4px_color-mix(in_oklab,var(--foreground)_45%,transparent)]" />
      </div>
      <div className={cn(className)}>{children}</div>
    </div>
  );
};

export default TracingBeam;
