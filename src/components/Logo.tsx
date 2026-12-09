import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-700 via-navy-900 to-navy-950 shadow-lg shadow-navy-900/25 ring-1 ring-white/15",
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <path
          fill="#ffffff"
          d="M32 13c-3.3-2.7-8.4-3.3-11.8-1.1C16.6 14.6 15.7 19 17 23.6c.9 3.4 1.5 5.4 1.7 9.1.2 4.1.6 9.5 3.4 9.5 2.9 0 2.7-5.5 3.7-9.5.6-2.3 1.6-3.9 6.2-3.9s5.6 1.6 6.2 3.9c1 4 .8 9.5 3.7 9.5 2.8 0 3.2-5.4 3.4-9.5.2-3.7.8-5.7 1.7-9.1 1.3-4.6.4-9-3.2-11.7-3.4-2.2-8.5-1.6-11.8 1.1z"
        />
        <circle cx="47" cy="17" r="5.5" fill="#2ec4b6" />
      </svg>
    </span>
  );
}

interface LogoProps {
  /** dark-text for light backgrounds (header), light-text for dark backgrounds (footer) */
  tone?: "dark-text" | "light-text";
  onClick?: () => void;
}

export default function Logo({ tone = "dark-text", onClick }: LogoProps) {
  const light = tone === "light-text";
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label="Pearl Dental Studio — back to home">
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className={cn("text-[19px] font-extrabold tracking-[-0.02em] sm:text-[20px]", light ? "text-white" : "text-navy-900")}>
          Pearl <span className="text-turquoise-500">Dental</span>
        </span>
        <span
          className={cn(
            "mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.42em] sm:text-[9.5px]",
            light ? "text-white/55" : "text-navy-900/45",
          )}
        >
          Studio · London
        </span>
      </span>
    </Link>
  );
}
