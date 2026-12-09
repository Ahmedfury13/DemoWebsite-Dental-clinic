import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { Reveal } from "./Reveal";

/** Clearly labelled ILLUSTRATIVE placeholders (SVG) — not real patient photos. */
function SmileIllustration({ variant }: { variant: "before" | "after" }) {
  const after = variant === "after";
  const teeth = [
    { x: 176, w: 30, h: after ? 40 : 34, r: after ? 0 : -4, fill: after ? "#ffffff" : "#e7d4a4" },
    { x: 208, w: 32, h: after ? 44 : 38, r: after ? 0 : 3, fill: after ? "#fdfefe" : "#e2cc94" },
    { x: 242, w: 34, h: after ? 47 : 41, r: after ? 0 : -2, fill: after ? "#ffffff" : "#ead9b0" },
    { x: 278, w: 34, h: after ? 48 : 40, r: after ? 0 : 4, fill: after ? "#ffffff" : "#e5d19e" },
    { x: 314, w: 34, h: after ? 48 : 42, r: after ? 0 : -3, fill: after ? "#ffffff" : "#e9d7ac" },
    { x: 350, w: 34, h: after ? 47 : 39, r: after ? 0 : 2, fill: after ? "#fdfefe" : "#e1cb92" },
    { x: 386, w: 32, h: after ? 44 : 37, r: after ? 0 : -4, fill: after ? "#ffffff" : "#e8d6ab" },
    { x: 420, w: 30, h: after ? 40 : 33, r: after ? 0 : 3, fill: after ? "#ffffff" : "#e3ce97" },
  ];
  return (
    <svg
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label={after ? "Illustrative after result: bright, aligned white smile" : "Illustrative before state: stained, uneven teeth"}
    >
      <defs>
        <linearGradient id={`ba-bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={after ? "#e9fbf7" : "#f4eee1"} />
          <stop offset="1" stopColor={after ? "#c8f1e9" : "#e6d9c0"} />
        </linearGradient>
        <linearGradient id={`ba-lip-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={after ? "#ef9aae" : "#cf8290"} />
          <stop offset="1" stopColor={after ? "#d9708a" : "#b46373"} />
        </linearGradient>
      </defs>

      <rect width="600" height="420" fill={`url(#ba-bg-${variant})`} />
      {/* soft decorative circles */}
      <circle cx="70" cy="70" r="46" fill="#ffffff" opacity="0.35" />
      <circle cx="540" cy="350" r="64" fill={after ? "#2ec4b6" : "#c9a86a"} opacity="0.12" />

      {/* Lips */}
      <path d="M118 226 C 182 150, 418 150, 482 226 C 430 306, 170 306, 118 226 Z" fill={`url(#ba-lip-${variant})`} />
      {/* Mouth opening */}
      <path d="M132 224 C 190 196, 410 196, 468 224 C 414 252, 186 252, 132 224 Z" fill="#5e1f2e" />

      {/* Upper teeth */}
      {teeth.map((t, i) => (
        <g key={i} transform={`rotate(${t.r} ${t.x + t.w / 2} 210)`}>
          <rect x={t.x} y={200 - (t.h - 40) / 2} width={t.w} height={t.h} rx={9} fill={t.fill} stroke={after ? "#d7ece9" : "#cdb985"} strokeWidth="1.5" />
          {after && <rect x={t.x + 5} y={204 - (t.h - 40) / 2} width={t.w - 10} height={t.h * 0.32} rx={6} fill="#ffffff" opacity="0.75" />}
          {!after && i % 3 === 1 && <circle cx={t.x + t.w / 2} cy={212} r="4.5" fill="#9c7b3f" opacity="0.55" />}
        </g>
      ))}

      {/* Lower lip highlight */}
      <path d="M170 268 C 240 292, 360 292, 430 268 C 380 300, 220 300, 170 268 Z" fill="#ffffff" opacity="0.18" />
    </svg>
  );
}

export default function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(97, Math.max(3, percent)));
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    updateFromClientX(event.clientX);
  };
  const stopDragging = () => {
    dragging.current = false;
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") setPosition((p) => Math.max(3, p - 4));
    if (event.key === "ArrowRight") setPosition((p) => Math.min(97, p + 4));
    if (event.key === "Home") setPosition(3);
    if (event.key === "End") setPosition(97);
  };

  return (
    <Reveal>
      <div className="card overflow-hidden">
        <div
          ref={containerRef}
          className="relative aspect-[16/11] w-full cursor-ew-resize touch-none select-none overflow-hidden sm:aspect-[16/8]"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
        >
          {/* AFTER — base layer */}
          <div className="absolute inset-0">
            <SmileIllustration variant="after" />
          </div>

          {/* BEFORE — clipped layer */}
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <SmileIllustration variant="before" />
          </div>

          {/* Corner labels */}
          <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-navy-950/75 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white backdrop-blur">
            Before · Illustrative
          </span>
          <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-full bg-turquoise-500/90 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white backdrop-blur">
            After · Illustrative
          </span>

          {/* Divider + handle */}
          <div className="pointer-events-none absolute inset-y-0 z-10 w-[3px] bg-white shadow-[0_0_18px_rgba(11,37,69,0.45)]" style={{ left: `${position}%`, transform: "translateX(-50%)" }}>
            <div
              role="slider"
              tabIndex={0}
              aria-label="Drag to compare before and after illustrations"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(position)}
              onKeyDown={onKeyDown}
              className="pointer-events-auto absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-white text-navy-900 shadow-[0_10px_30px_rgba(11,37,69,0.4)] ring-4 ring-turquoise-500/30 transition-transform hover:scale-110 focus-visible:outline-none sm:h-14 sm:w-14"
            >
              <span className="flex items-center">
                <ChevronLeft className="h-5 w-5 text-turquoise-700" />
                <ChevronRight className="-ml-1.5 h-5 w-5 text-turquoise-700" />
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 bg-white px-6 py-5 text-center sm:flex-row sm:text-left">
          <p className="inline-flex items-center gap-2 text-[13px] font-bold text-navy-900/70">
            <MoveHorizontal className="h-4.5 w-4.5 text-turquoise-600" />
            Drag the handle (or use ← → keys) to compare
          </p>
          <p className="text-xs font-medium text-navy-900/45">
            Illustrative placeholders only — actual results vary by patient and treatment.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
