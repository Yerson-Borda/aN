"use client";

import { Card } from "@/components/ui/card";
import CardGlow, { trackGlow } from "@/components/cards/CardGlow";
import { cn } from "@/lib/utils";

const BentoCard = ({
  icon,
  title,
  className,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <Card
    onPointerMove={trackGlow}
    className={cn(
      "group relative min-w-0 gap-3 overflow-hidden rounded-lg border border-border bg-card p-4 shadow-sm transition-colors duration-150 hover:border-foreground/25",
      className,
    )}
  >
    <CardGlow />
    <div className="flex items-center gap-2 text-muted-foreground">
      {icon}
      <h3 className="font-heading text-sm font-semibold text-foreground">
        {title}
      </h3>
    </div>
    {children}
  </Card>
);

export default BentoCard;
