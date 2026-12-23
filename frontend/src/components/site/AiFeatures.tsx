import { InfoCard, SectionHeader } from "@/components/site/primitives";
import { aiFeatures } from "@/data/site";

export function AiFeatures() {
  return (
    <section id="ai-features" className="section-y bg-surface">
      <div className="container-page">
        <SectionHeader
          eyebrow="AI Features"
          title={
            <>
              What the <span className="text-gradient">AI does for you</span>
            </>
          }
          subtitle="AI and smart rules built into your daily sales work. You stay in control of every message and decision."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aiFeatures.map((f) => (
            <InfoCard
              key={f.title}
              icon={f.icon}
              tone={f.tone}
              title={f.title}
              description={f.description}
            />
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Feature availability and AI usage limits depend on your plan.
        </p>
      </div>
    </section>
  );
}
