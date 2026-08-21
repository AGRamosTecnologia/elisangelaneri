export type ButtonVariant = "primary" | "onDark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition duration-200 active:scale-[0.98] min-h-12 px-7 py-3.5";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-700 text-canvas shadow-lg shadow-brand-900/20 hover:bg-brand-800 hover:shadow-xl hover:shadow-brand-900/25",
  onDark:
    "border border-canvas/35 bg-canvas/10 text-canvas backdrop-blur-sm hover:border-canvas/70 hover:bg-canvas/20",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = ""): string {
  return `${base} ${variants[variant]} ${extra}`.trim();
}
