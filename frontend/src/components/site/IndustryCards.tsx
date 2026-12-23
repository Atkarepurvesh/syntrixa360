import { CircleCheck } from "lucide-react";

import { IndustryArt } from "@/components/site/IndustryArt";
import { IconBadge } from "@/components/site/primitives";
import { industries } from "@/data/site";

export function IndustryCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {industries.map((ind) => (
        <article
          key={ind.title}
          className="reveal overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
        >
          <IndustryArt title={ind.title} />
          <div className="p-7">
            <div className="flex items-center gap-3">
              <IconBadge name={ind.icon} tone={ind.tone} size="sm" />
              <h3 className="text-lg font-bold text-navy">{ind.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {ind.description}
            </p>
            <ul className="mt-4 space-y-2 border-t border-border pt-4">
              {ind.points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2 text-sm text-navy"
                >
                  <CircleCheck
                    className="mt-0.5 size-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
