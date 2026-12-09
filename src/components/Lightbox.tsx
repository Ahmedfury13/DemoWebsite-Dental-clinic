import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import type { GalleryImage } from "@/data/content";
import SmartImage from "./SmartImage";

interface LightboxContextValue {
  openLightbox: (images: GalleryImage[], index: number) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox(): LightboxContextValue {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox must be used within a LightboxProvider");
  return ctx;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setOpen(false), []);
  const openLightbox = useCallback((list: GalleryImage[], startIndex: number) => {
    setImages(list);
    setIndex(startIndex);
    setOpen(true);
  }, []);

  const showPrev = useCallback(() => setIndex((i) => (images.length ? (i - 1 + images.length) % images.length : 0)), [images.length]);
  const showNext = useCallback(() => setIndex((i) => (images.length ? (i + 1) % images.length : 0)), [images.length]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, showPrev, showNext]);

  const onTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 55) {
      if (delta > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };

  const current = images[index];

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}
      {open &&
        current &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] flex flex-col bg-navy-950/95 backdrop-blur-md animate-overlay-in"
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery lightbox"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 text-white sm:px-8">
              <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-white/80 ring-1 ring-white/15">
                {current.category}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold tabular-nums text-white/70">
                  {index + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 backdrop-blur transition hover:scale-110 hover:bg-turquoise-500 sm:left-6 sm:h-14 sm:w-14"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>

              <figure key={current.id} className="animate-pop-in flex max-h-full w-full max-w-5xl flex-col items-center">
                <SmartImage
                  src={current.src}
                  alt={current.alt}
                  wrapperClassName="mx-auto max-h-[72vh] w-full max-w-4xl rounded-2xl shadow-2xl sm:rounded-3xl"
                  className="mx-auto max-h-[72vh] w-auto max-w-full object-contain"
                  eager
                />
                <figcaption className="mt-4 max-w-2xl text-center">
                  <p className="text-sm font-semibold leading-relaxed text-white/85 sm:text-base">{current.caption}</p>
                  <p className="mt-1 text-xs font-medium text-white/45">Pearl Dental Studio · Illustrative clinic photography</p>
                </figcaption>
              </figure>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 backdrop-blur transition hover:scale-110 hover:bg-turquoise-500 sm:right-6 sm:h-14 sm:w-14"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </div>

            {/* Thumbnail strip */}
            <div className="hidden justify-center gap-2 overflow-x-auto px-6 pb-6 sm:flex">
              {images.map((image, i) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View image ${i + 1}: ${image.caption}`}
                  aria-current={i === index}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl ring-2 transition-all duration-300 ${
                    i === index ? "ring-turquoise-400 opacity-100" : "ring-white/10 opacity-50 hover:opacity-90"
                  }`}
                >
                  <img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            <div className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-[11px] font-semibold text-white/40 lg:flex">
              <ZoomIn className="h-3.5 w-3.5" /> Use arrow keys or swipe to browse
            </div>
          </div>,
          document.body,
        )}
    </LightboxContext.Provider>
  );
}
