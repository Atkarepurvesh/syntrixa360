import { Check } from "lucide-react";

import { CTAButton } from "@/components/site/primitives";
import { ANNUAL_PAID_MONTHS, TRIAL, type pricingPlans } from "@/data/site";
import { cn } from "@/lib/utils";

export type Billing = "monthly" | "annual";

const inr = (n: number) => `\u20b9${n.toLocaleString("en-IN")}`;

export function PricingCard({
  plan,
  billing,
}: {
  plan: (typeof pricingPlans)[number];
  billing: Billing;
}) {
  const dark = plan.highlighted;
  const annual = billing === "annual";
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1",
        dark
          ? "premium-dark border-amber-300/60 text-white shadow-panel"
          : "border-border bg-card shadow-card hover:shadow-lift",
      )}
    >
      {dark ? (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-200 to-amber-400 px-4 py-1.5 text-[11px] font-extrabold tracking-wider whitespace-nowrap text-slate-900 uppercase shadow-lg">
          Most Popular
        </span>
      ) : null}
      <h3
        className={cn(
          "text-xl font-extrabold",
          dark ? "text-white" : "text-navy",
        )}
      >
        {plan.name}
      </h3>
      <p
        className={cn(
          "mt-2 min-h-10 text-sm",
          dark ? "text-white/70" : "text-muted-foreground",
        )}
      >
        {plan.description}
      </p>

      <p className="mt-6 flex items-baseline gap-1.5">
        <span
          className={cn(
            "text-4xl font-extrabold tracking-tight",
            dark ? "text-white" : "text-navy",
          )}
        >
          {inr(annual ? plan.monthly * ANNUAL_PAID_MONTHS : plan.monthly)}
        </span>
        <span
          className={cn(
            "text-sm font-semibold",
            dark ? "text-white/60" : "text-muted-foreground",
          )}
        >
          / {annual ? "year" : "month"}
        </span>
      </p>
      <p
        className={cn(
          "mt-2 min-h-10 text-sm font-semibold",
          dark ? "text-amber-200" : "text-emerald-700",
        )}
      >
        {annual ? (
          <>
            <s className="mr-2 opacity-60">{inr(plan.monthly * 12)}</s>
            You save {inr(plan.monthly * (12 - ANNUAL_PAID_MONTHS))} (1 month
            free)
          </>
        ) : (
          "Pay annually and get 1 month free"
        )}
      </p>

      <CTAButton
        to="/book-demo"
        variant={dark ? "primary" : "outline"}
        className={cn(
          "mt-5 w-full",
          dark && "from-amber-200 via-amber-300 to-amber-400 text-slate-900",
        )}
      >
        {TRIAL.cta}
      </CTAButton>

      <p
        className={cn(
          "mt-7 border-t pt-6 text-xs font-bold tracking-[0.14em] uppercase",
          dark
            ? "border-white/15 text-white/60"
            : "border-border text-muted-foreground",
        )}
      >
        {plan.includes}
      </p>
      <ul className="mt-4 space-y-3">
        {plan.features.map((f) => (
          <li
            key={f}
            className={cn(
              "flex items-start gap-2.5 text-sm",
              dark ? "text-white/85" : "text-foreground",
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full",
                dark
                  ? "bg-amber-300/20 text-amber-200"
                  : "bg-brand-soft text-brand",
              )}
            >
              <Check className="size-3" aria-hidden="true" />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
