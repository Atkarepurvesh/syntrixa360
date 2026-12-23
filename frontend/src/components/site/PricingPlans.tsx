import { useState } from "react";
import { Building2, Check } from "lucide-react";

import { PricingCard, type Billing } from "@/components/site/PricingCard";
import { CTAButton } from "@/components/site/primitives";
import { enterprisePlan, pricingPlans } from "@/data/site";
import { cn } from "@/lib/utils";

const options: { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual \u00b7 1 month free" },
];

export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("annual");
  return (
    <>
      <div className="flex justify-center">
        <div
          className="inline-flex rounded-full border border-border bg-card p-1.5 shadow-card"
          role="group"
          aria-label="Billing period"
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              aria-pressed={billing === o.value}
              onClick={() => setBilling(o.value)}
              className={cn(
                "rounded-full px-4 py-2.5 text-sm font-bold transition-colors sm:px-6",
                billing === o.value
                  ? "bg-navy text-white"
                  : "text-muted-foreground hover:text-navy",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-7 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} billing={billing} />
        ))}
      </div>

      <div className="premium-dark mt-8 grid gap-8 rounded-3xl border border-amber-300/40 p-8 text-white shadow-panel sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 px-4 py-1.5 text-xs font-bold tracking-wider text-amber-200 uppercase">
            <Building2 className="size-3.5" aria-hidden="true" />
            {enterprisePlan.tagline}
          </p>
          <h3 className="mt-4 text-3xl font-extrabold text-white">
            {enterprisePlan.name}
          </h3>
          <p className="mt-3 text-sm text-white/70">
            {enterprisePlan.description}
          </p>
          <CTAButton
            to="/book-demo"
            className="mt-6 w-full from-amber-200 via-amber-300 to-amber-400 text-slate-900 sm:w-auto"
          >
            Talk to Our Team
          </CTAButton>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {enterprisePlan.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm text-white/85"
            >
              <Check
                className="mt-0.5 size-4 shrink-0 text-amber-200"
                aria-hidden="true"
              />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
