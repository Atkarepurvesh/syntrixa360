import { CTAButton, IconBadge } from "@/components/site/primitives";
import { growth, growthLevers, TRIAL } from "@/data/site";

export function GrowthSection() {
  return (
    <section className="section-y bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="reveal">
          <p className="text-gradient text-7xl font-extrabold tracking-tight sm:text-8xl">
            {growth.headline}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
            Your sales can grow up to 5x–10x
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Most sales are lost after the enquiry arrives. Syntrixa360 works on
            exactly that gap.
          </p>
          <CTAButton to="/book-demo" className="mt-7">
            {TRIAL.cta}
          </CTAButton>
          <p className="mt-4 max-w-md text-xs text-muted-foreground">
            {growth.disclaimer}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {growthLevers.map((g) => (
            <article
              key={g.title}
              className="reveal rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <IconBadge name={g.icon} />
              <h3 className="mt-4 text-base font-bold text-navy">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {g.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
