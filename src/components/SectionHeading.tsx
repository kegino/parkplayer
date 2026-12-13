import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full border border-[#E7E2D8] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#14261C] sm:text-4xl md:text-[2.65rem] md:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[#4A5D52] leading-relaxed sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
