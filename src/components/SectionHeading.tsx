import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-3xl", centered ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && (
        <p className={cn(light ? "eyebrow-light" : "eyebrow", centered && "justify-center")}>
          <span className="h-px w-7 bg-current opacity-50" aria-hidden="true" />
          {eyebrow}
          {centered && <span className="h-px w-7 bg-current opacity-50" aria-hidden="true" />}
        </p>
      )}
      <h2
        className={cn(
          "mt-4 font-display text-[1.9rem] font-semibold leading-[1.14] tracking-[-0.01em] sm:text-4xl lg:text-[2.7rem]",
          light ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-[15px] leading-relaxed sm:text-[17px]", light ? "text-white/70" : "text-navy-900/60")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
