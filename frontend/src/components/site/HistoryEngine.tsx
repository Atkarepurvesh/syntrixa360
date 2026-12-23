import { ArrowDown, Sparkles } from "lucide-react";

import { IconBadge, SectionHeader } from "@/components/site/primitives";
import { historyOutcomes, historySources } from "@/data/site";

export function HistoryEngine() {
  return (
    <section id="how-we-do-it" className="section-y">
      <div className="container-page">
        <SectionHeader
          eyebrow="How We Do It"
          title={
            <>
              Powered by{" "}
              <span className="text-brand">
                Conversation &amp; Customer History
              </span>
            </>
          }
          subtitle="Syntrixa360 does not guess. Every suggestion starts from what your customer said and how they have bought before."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {historySources.map((s) => (
            <article
              key={s.title}
              className="reveal rounded-3xl border border-border bg-card p-8 shadow-card"
            >
              <IconBadge name={s.icon} size="lg" />
              <h3 className="mt-5 text-xl font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {s.description}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2.5 text-sm font-semibold text-navy"
                  >
                    <span
                      className="size-1.5 rounded-full bg-brand"
                      aria-hidden="true"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="premium-dark mt-5 rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col items-center gap-3 text-center">
            <ArrowDown className="size-5 text-white/60" aria-hidden="true" />
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white">
              <Sparkles className="size-4" aria-hidden="true" />
              AI reads both histories together
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {historyOutcomes.map((o) => (
              <div
                key={o.title}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"
              >
                <IconBadge name={o.icon} size="sm" />
                <p className="mt-4 text-sm font-bold text-white">{o.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  {o.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
