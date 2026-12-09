import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  X,
  Phone,
  CalendarDays,
  User,
  Mail,
  ChevronDown,
  CircleCheck,
  ShieldCheck,
  Clock3,
  Send,
} from "lucide-react";
import { clinic, whatsappLink } from "@/config/clinic";
import { services, doctors } from "@/data/content";
import { WhatsAppIcon } from "./BrandIcons";
import { cn } from "@/utils/cn";

interface BookingPreset {
  service?: string;
  doctor?: string;
}
interface BookingContextValue {
  openBooking: (preset?: BookingPreset) => void;
  closeBooking: () => void;
  isOpen: boolean;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within a BookingProvider");
  return ctx;
}

const timeSlots = [
  "08:00 – 10:00",
  "10:00 – 12:00",
  "12:00 – 14:00",
  "14:00 – 16:00",
  "16:00 – 18:00",
  "18:00 – 20:00",
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  doctor: string;
  date: string;
  time: string;
  message: string;
}

const emptyForm: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  doctor: "",
  date: "",
  time: "",
  message: "",
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((preset: BookingPreset = {}) => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setForm({ ...emptyForm, service: preset.service ?? "", doctor: preset.doctor ?? "" });
    setErrors({});
    setSubmitted(false);
    setWaUrl("");
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => setOpen(false), []);

  /* Scroll lock, Escape to close and a lightweight focus trap */
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
        return;
      }
      if (event.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = previousOverflow;
      lastFocused.current?.focus?.();
    };
  }, [open]);

  const update =
    (key: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    else if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!/^[+()\-\s\d]{7,20}$/.test(form.phone.trim())) next.phone = "Please enter a valid phone number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.service) next.service = "Please choose a treatment or service.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMessage = (): string =>
    [
      "Hello Pearl Dental Studio, I would like to book a dental appointment.",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : "",
      `Service: ${form.service}`,
      form.doctor ? `Preferred dentist: ${form.doctor}` : "",
      form.date ? `Preferred date: ${form.date}` : "",
      form.time ? `Preferred time: ${form.time}` : "",
      form.message.trim() ? `Notes: ${form.message.trim()}` : "",
      "",
      "Please let me know the available slots. Thank you.",
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      panelRef.current?.querySelector<HTMLElement>(".input-error")?.focus();
      return;
    }
    const url = whatsappLink(buildMessage());
    setWaUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const today = new Date().toISOString().split("T")[0];
  const value = useMemo<BookingContextValue>(
    () => ({ openBooking, closeBooking, isOpen: open }),
    [openBooking, closeBooking, open],
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
          >
            <button
              type="button"
              aria-label="Close booking dialog"
              className="animate-overlay-in absolute inset-0 cursor-default bg-navy-950/60 backdrop-blur-sm"
              onClick={closeBooking}
            />
            <div
              ref={panelRef}
              className="animate-modal-in relative flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem]"
            >
              {/* Header */}
              <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 px-6 py-6 text-white sm:px-9 sm:py-7">
                <div className="dot-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeBooking}
                  aria-label="Close booking dialog"
                  className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
                <p className="eyebrow-light">
                  <CalendarDays className="h-4 w-4" /> Appointments
                </p>
                <h2 id="booking-title" className="mt-2 font-display text-2xl font-semibold sm:text-[2rem] sm:leading-tight">
                  Book Your Visit
                </h2>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/70">
                  Choose your treatment and leave your details — our concierge confirms available slots during opening hours.
                </p>
              </div>

              {/* Body */}
              <div className="overflow-y-auto px-6 py-6 sm:px-9 sm:py-7">
                {submitted ? (
                  <div className="animate-pop-in text-center">
                    <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-turquoise-50 text-turquoise-600 ring-8 ring-turquoise-50/70">
                      <CircleCheck className="h-11 w-11" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-navy-900">
                      Your request is ready{form.name.trim() ? `, ${form.name.trim().split(" ")[0]}` : ""}!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-900/65">
                      We opened WhatsApp with your appointment details prefilled. Press{" "}
                      <strong className="text-navy-900">Send</strong> in WhatsApp to deliver the request to our concierge team.
                    </p>
                    <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-pearl p-4 text-left text-[13px] leading-relaxed text-navy-900/70 ring-1 ring-navy-900/5">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-turquoise-600" />
                      <span>
                        Your appointment is <strong className="text-navy-900">not confirmed</strong> until our team reviews
                        availability and replies to you directly.
                      </span>
                    </div>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                        <WhatsAppIcon className="h-5 w-5" /> Continue on WhatsApp
                      </a>
                      <a href={clinic.phoneHref} className="btn-outline">
                        <Phone className="h-4.5 w-4.5" /> Call {clinic.phoneDisplay}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-5 text-sm font-bold text-navy-900/50 underline-offset-4 transition hover:text-turquoise-600 hover:underline"
                    >
                      ← Edit booking details
                    </button>
                  </div>
                ) : (
                  <>
                    {/* One-tap WhatsApp booking with the prescribed message */}
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border-2 border-whatsapp/25 bg-whatsapp/[0.07] p-4 transition-all duration-300 hover:border-whatsapp/60 hover:bg-whatsapp/[0.12]"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-whatsapp text-white shadow-[0_10px_25px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-110">
                        <WhatsAppIcon className="h-6 w-6" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-extrabold text-navy-900">Quick book via WhatsApp</span>
                        <span className="clamp-2 block text-xs leading-relaxed text-navy-900/60">
                          “{clinic.defaultBookingMessage}”
                        </span>
                      </span>
                      <Send className="h-5 w-5 shrink-0 text-whatsapp-dark transition-transform duration-300 group-hover:translate-x-1" />
                    </a>

                    <div className="my-6 flex items-center gap-4" aria-hidden="true">
                      <span className="h-px flex-1 bg-navy-900/10" />
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-navy-900/40">
                        or request with details
                      </span>
                      <span className="h-px flex-1 bg-navy-900/10" />
                    </div>

                    <form onSubmit={handleSubmit} noValidate>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="bk-name" className="label">
                            Full name <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <User className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/35" />
                            <input
                              id="bk-name"
                              type="text"
                              autoComplete="name"
                              placeholder="e.g. Olivia Bennett"
                              value={form.name}
                              onChange={update("name")}
                              className={cn("input pl-11", errors.name && "input-error")}
                              aria-invalid={!!errors.name}
                            />
                          </div>
                          {errors.name && <p className="field-error">{errors.name}</p>}
                        </div>

                        <div>
                          <label htmlFor="bk-phone" className="label">
                            Phone number <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/35" />
                            <input
                              id="bk-phone"
                              type="tel"
                              autoComplete="tel"
                              placeholder="+44 7700 900 000"
                              value={form.phone}
                              onChange={update("phone")}
                              className={cn("input pl-11", errors.phone && "input-error")}
                              aria-invalid={!!errors.phone}
                            />
                          </div>
                          {errors.phone && <p className="field-error">{errors.phone}</p>}
                        </div>

                        <div>
                          <label htmlFor="bk-email" className="label">
                            Email <span className="font-medium text-navy-900/40">(optional)</span>
                          </label>
                          <div className="relative">
                            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/35" />
                            <input
                              id="bk-email"
                              type="email"
                              autoComplete="email"
                              placeholder="you@example.com"
                              value={form.email}
                              onChange={update("email")}
                              className={cn("input pl-11", errors.email && "input-error")}
                              aria-invalid={!!errors.email}
                            />
                          </div>
                          {errors.email && <p className="field-error">{errors.email}</p>}
                        </div>

                        <div>
                          <label htmlFor="bk-service" className="label">
                            Treatment / service <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <select
                              id="bk-service"
                              value={form.service}
                              onChange={update("service")}
                              className={cn(
                                "input appearance-none pr-10",
                                !form.service && "text-navy-900/40",
                                errors.service && "input-error",
                              )}
                              aria-invalid={!!errors.service}
                            >
                              <option value="" disabled>
                                Select a service…
                              </option>
                              {services.map((service) => (
                                <option key={service.slug} value={service.title}>
                                  {service.title}
                                </option>
                              ))}
                              <option value="General consultation">General consultation</option>
                              <option value="Emergency dental care">Emergency dental care</option>
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/40" />
                          </div>
                          {errors.service && <p className="field-error">{errors.service}</p>}
                        </div>

                        <div>
                          <label htmlFor="bk-doctor" className="label">
                            Preferred dentist <span className="font-medium text-navy-900/40">(optional)</span>
                          </label>
                          <div className="relative">
                            <select
                              id="bk-doctor"
                              value={form.doctor}
                              onChange={update("doctor")}
                              className={cn("input appearance-none pr-10", !form.doctor && "text-navy-900/40")}
                            >
                              <option value="">No preference</option>
                              {doctors.map((doctor) => (
                                <option key={doctor.id} value={doctor.name}>
                                  {doctor.name} — {doctor.role}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/40" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label htmlFor="bk-date" className="label">
                              Date
                            </label>
                            <input id="bk-date" type="date" min={today} value={form.date} onChange={update("date")} className="input px-3.5" />
                          </div>
                          <div>
                            <label htmlFor="bk-time" className="label">
                              Time
                            </label>
                            <div className="relative">
                              <select
                                id="bk-time"
                                value={form.time}
                                onChange={update("time")}
                                className={cn("input appearance-none px-3.5 pr-8", !form.time && "text-navy-900/40")}
                              >
                                <option value="">Any</option>
                                {timeSlots.map((slot) => (
                                  <option key={slot} value={slot}>
                                    {slot}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/40" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <label htmlFor="bk-message" className="label">
                          Additional notes <span className="font-medium text-navy-900/40">(optional)</span>
                        </label>
                        <textarea
                          id="bk-message"
                          rows={3}
                          placeholder="Tell us about your symptoms, goals or any questions…"
                          value={form.message}
                          onChange={update("message")}
                          className="input resize-none"
                        />
                      </div>

                      <button type="submit" className="btn-primary mt-6 w-full py-4 text-base">
                        <WhatsAppIcon className="h-5 w-5" /> Review &amp; send via WhatsApp
                      </button>
                      <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-navy-900/50">
                        <Clock3 className="h-3.5 w-3.5" /> We reply during opening hours — typically within 30 minutes.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </BookingContext.Provider>
  );
}
