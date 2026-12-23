import { icons, type LucideProps } from "lucide-react";

export type ToneName =
  "brand" | "navy" | "success" | "warning" | "violet" | "teal" | "rose";

export const toneClasses: Record<ToneName, string> = {
  brand: "bg-brand-soft text-brand",
  navy: "bg-secondary text-navy",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  violet: "bg-violet-soft text-violet",
  teal: "bg-teal-soft text-teal",
  rose: "bg-rose-soft text-rose",
};

export const toneSolid: Record<ToneName, string> = {
  brand: "from-blue-500 to-indigo-600 shadow-indigo-500/30",
  navy: "from-slate-600 to-slate-900 shadow-slate-500/30",
  success: "from-emerald-400 to-teal-600 shadow-emerald-500/30",
  warning: "from-amber-400 to-orange-600 shadow-orange-500/30",
  violet: "from-violet-500 to-fuchsia-600 shadow-violet-500/30",
  teal: "from-cyan-400 to-sky-600 shadow-cyan-500/30",
  rose: "from-rose-400 to-pink-600 shadow-rose-500/30",
};

export const toneCard: Record<ToneName, string> = {
  brand: "from-blue-50 border-blue-200/70",
  navy: "from-slate-50 border-slate-200",
  success: "from-emerald-50 border-emerald-200/70",
  warning: "from-amber-50 border-amber-200/70",
  violet: "from-violet-50 border-violet-200/70",
  teal: "from-cyan-50 border-cyan-200/70",
  rose: "from-rose-50 border-rose-200/70",
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name as keyof typeof icons] ?? icons.Circle;
  return <Cmp aria-hidden="true" {...props} />;
}
