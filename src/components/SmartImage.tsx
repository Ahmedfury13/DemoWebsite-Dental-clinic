import { useState, type ImgHTMLAttributes } from "react";
import { ToothbrushSparkles } from "lucide-react";
import { cn } from "@/utils/cn";

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  /** Load immediately (for above-the-fold imagery) */
  eager?: boolean;
}

/**
 * Image with an animated skeleton while loading and a branded
 * fallback if the source fails — so the UI never shows a broken image.
 */
export default function SmartImage({ src, alt, className, wrapperClassName, eager = false, ...rest }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-navy-100/70", wrapperClassName)}>
      {!loaded && !error && <div className="skeleton-shimmer absolute inset-0" aria-hidden="true" />}
      {error ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-6 text-center"
        >
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-turquoise-300 ring-1 ring-white/15">
            <ToothbrushSparkles className="h-7 w-7" />
          </span>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-white/70">
            Pearl Dental Studio
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={cn(
            "h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            loaded ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
            className,
          )}
          {...rest}
        />
      )}
    </div>
  );
}
