import { LeafMark } from "@/components/ui/LeafMark";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`${isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <div
        className={`flex items-center gap-3 ${isCentered ? "justify-center" : ""}`}
        data-reveal="up"
      >
        <LeafMark className={`h-4 w-12 ${isDark ? "text-brand-300" : "text-brand-600"}`} />
        <p className={`eyebrow ${isDark ? "text-brand-200" : "text-brand-700"}`}>{eyebrow}</p>
      </div>

      <h2
        className={`mt-4 text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-canvas" : "text-ink"
        }`}
        data-reveal="up"
        data-reveal-delay="90"
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-brand-100/85" : "text-ink-muted"
          }`}
          data-reveal="up"
          data-reveal-delay="180"
        >
          {description}
        </p>
      )}
    </div>
  );
}
