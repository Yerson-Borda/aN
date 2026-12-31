"use client";

import { GraduationCap } from "lucide-react";
import { type EducationItem } from "@/constant";
import { Card } from "@/components/ui/card";
import CardGlow, { trackGlow } from "./CardGlow";

const EducationCard = ({ item }: { item: EducationItem }) => {
  return (
    <div className="relative pl-9 sm:pl-11">
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 flex w-7 select-none flex-col items-center sm:w-8">
        <div className="relative z-[2] flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card shadow-sm sm:size-8">
          <GraduationCap className="size-4 text-muted-foreground" />
        </div>
        <div className="mt-1.5 w-px flex-1 bg-border" />
      </div>

      <Card
        onPointerMove={trackGlow}
        className="group relative gap-0 rounded-lg border border-border bg-card p-6 shadow-sm transition-all duration-150 hover:border-border/80 hover:shadow-md"
      >
        <CardGlow />
        <div className="flex flex-wrap items-baseline gap-x-2.5">
          <h3 className="font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
            {item.degree}
          </h3>
          <span className="font-heading text-sm font-normal text-muted-foreground sm:text-base">
            /{" "}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm underline-offset-4 transition-colors duration-150 hover:text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.school}
            </a>
          </span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 font-para text-xs text-muted-foreground sm:text-sm">
          <span>{item.period}</span>
          <span className="select-none text-border">•</span>
          <span>{item.location}</span>
          {item.note && (
            <>
              <span className="select-none text-border">•</span>
              <span>{item.note}</span>
            </>
          )}
        </div>
      </Card>
    </div>
  );
};

export default EducationCard;
