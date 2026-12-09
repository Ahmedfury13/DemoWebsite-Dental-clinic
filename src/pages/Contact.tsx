import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  Navigation,
  CalendarDays,
  User,
  MessageSquareText,
  ChevronDown,
  CircleCheck,
  ShieldCheck,
  Loader2,
  Send,
  Plus,
  Minus,
  Siren,
} from "lucide-react";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { clinic, whatsappLink, emailLink, getOpenStatus } from "@/config/clinic";
import { services, generalFaqs, brandImages } from "@/data/content";
import { useBooking } from "@/components/BookingModal";
import { cn } from "@/utils/cn";

interface ContactForm {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}
const initialForm: ContactForm = { name: "", phone: "", email: "", service: "", message: "" };

type Status = "idle" | "sending" | "success";

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [channels, setChannels] = useState<{ wa: string; mail: string }>({ wa: "", mail: "" });
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { openBooking } = useBooking();
  const openStatus = getOpenStatus();

  const update =
    (key: keyof ContactForm) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactForm, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!/^[+()\-\s\d]{7,20}$/.test(form.phone.trim())) next.phone = "Please enter a valid phone number.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Please tell us a little more (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    if (!validate()) {
      event.currentTarget.querySelector<HTMLElement>(".input-error")?.focus();
      return;
    }
    setStatus("sending");
    // Prepare the message (no backend is connected — the user delivers it via WhatsApp/email next).
    window.setTimeout(() => {
      const message = [
        "Hello Pearl Dental Studio website team,",
        "",
        `Name: ${form.name.trim()}`,
        `Phone: ${form.phone.trim()}`,
        `Email: ${form.email.trim()}`,
        `Regarding: ${form.service || "General enquiry"}`,
        "",
        "Message:",
        form.message.trim(),
      ].join("\n");
      setChannels({
        wa: whatsappLink(message),
        mail: emailLink(`Website enquiry from ${form.name.trim()}`, message),
      });
      setStatus("success");
    }, 900);
  };

  const infoCards = [
    {
      key: "visit",
      icon: MapPin,
      label: "Visit the studio",
      value: clinic.address,
      action: "Get directions",
      href: clinic.directionsUrl,
      external: true,
    },
    {
      key: "call",
      icon: Phone,
      label: "Call us",
      value: clinic.phoneDisplay,
      action: "Call now",
      href: clinic.phoneHref,
      external: false,
    },
    {
      key: "whatsapp",
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: clinic.whatsappDisplay,
      action: "Start a chat",
      href: whatsappLink(),
      external: true,
    },
    {
      key: "email",
      icon: Mail,
      label: "Email us",
      value: clinic.email,
      action: "Send an email",
      href: clinic.emailHref,
      external: false,
    },
  ];

  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact Pearl Dental Studio in Mayfair, London. Call +44 20 7946 0123, WhatsApp +44 7700 900 123, email hello@pearldentalstudio.com or visit 42 Park Lane, London W1K 1PW. View opening hours and Google Maps directions."
      />

      <PageHero
        breadcrumb="Contact"
        title="We'd Love to"
        highlight="Hear From You"
        subtitle="Questions, appointments or emergencies — reach our concierge team through whichever channel suits you best."
        image={brandImages.receptionLuxury}
      />

      {/* Info cards */}
      <section className="relative z-10 -mt-10 sm:-mt-14">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {infoCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.key} delay={i * 90} className="h-full">
                <a
                  href={card.href}
                  {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card group flex h-full flex-col p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-24px_rgba(11,37,69,0.4)]"
                >
                  <span className="grid h-13 w-13 place-items-center rounded-2xl bg-turquoise-50 p-3.5 text-turquoise-700 ring-1 ring-turquoise-600/15 transition-all duration-500 group-hover:bg-turquoise-500 group-hover:text-white group-hover:shadow-glow">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.2em] text-navy-900/45">{card.label}</p>
                  <p className="mt-1.5 flex-1 text-[14.5px] font-bold leading-relaxed text-navy-900">{card.value}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-turquoise-700">
                    {card.action}
                    <Navigation className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Form + hours */}
      <section className="section-pad">
        <div className="container-x grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* Form card */}
          <Reveal>
            <div className="card h-full p-7 sm:p-10">
              {status === "success" ? (
                <div className="animate-pop-in flex h-full flex-col items-center justify-center py-8 text-center">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-turquoise-50 text-turquoise-600 ring-8 ring-turquoise-50/70">
                    <CircleCheck className="h-11 w-11" />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-semibold text-navy-900">Thank you, {form.name.trim().split(" ")[0]}!</h2>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-navy-900/65">
                    Your message has been prepared. Because this demo website is not connected to a live booking
                    backend, please send it through either channel below — our team will respond during opening hours.
                  </p>
                  <div className="mt-7 flex w-full max-w-md flex-col gap-3 sm:flex-row">
                    <a href={channels.wa} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1">
                      <WhatsAppIcon className="h-5 w-5" /> Send via WhatsApp
                    </a>
                    <a href={channels.mail} className="btn-outline flex-1">
                      <Mail className="h-4.5 w-4.5" /> Send via Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(initialForm);
                      setStatus("idle");
                    }}
                    className="mt-6 text-sm font-bold text-navy-900/50 underline-offset-4 transition hover:text-turquoise-600 hover:underline"
                  >
                    ← Send another message
                  </button>
                </div>
              ) : (
                <>
                  <p className="eyebrow">
                    <MessageSquareText className="h-4 w-4" /> Send a message
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900">How can we help you?</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-900/60">
                    Fill in the form and our concierge will get back to you — usually within 30 minutes during opening hours.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="mt-8">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ct-name" className="label">
                          Full name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/35" />
                          <input
                            id="ct-name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your full name"
                            value={form.name}
                            onChange={update("name")}
                            className={cn("input pl-11", errors.name && "input-error")}
                            aria-invalid={!!errors.name}
                          />
                        </div>
                        {errors.name && <p className="field-error">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="ct-phone" className="label">
                          Phone number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/35" />
                          <input
                            id="ct-phone"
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
                        <label htmlFor="ct-email" className="label">
                          Email address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/35" />
                          <input
                            id="ct-email"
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
                        <label htmlFor="ct-service" className="label">
                          Regarding
                        </label>
                        <div className="relative">
                          <select
                            id="ct-service"
                            value={form.service}
                            onChange={update("service")}
                            className={cn("input appearance-none pr-10", !form.service && "text-navy-900/40")}
                          >
                            <option value="">General enquiry</option>
                            {services.map((service) => (
                              <option key={service.slug} value={service.title}>
                                {service.title}
                              </option>
                            ))}
                            <option value="Emergency dental care">Emergency dental care</option>
                            <option value="Feedback / testimonial">Feedback / testimonial</option>
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/40" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor="ct-message" className="label">
                        Your message <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <MessageSquareText className="pointer-events-none absolute left-4 top-4 h-4.5 w-4.5 text-navy-900/35" />
                        <textarea
                          id="ct-message"
                          rows={5}
                          placeholder="Tell us how we can help — symptoms, preferred dates, questions…"
                          value={form.message}
                          onChange={update("message")}
                          className={cn("input resize-none pl-11", errors.message && "input-error")}
                          aria-invalid={!!errors.message}
                        />
                      </div>
                      {errors.message && <p className="field-error">{errors.message}</p>}
                    </div>

                    <button type="submit" disabled={status === "sending"} className="btn-primary mt-7 w-full py-4 text-base sm:w-auto sm:px-12">
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" /> Preparing your message…
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5" /> Send Message
                        </>
                      )}
                    </button>
                    <p className="mt-4 flex items-start gap-2 text-[12px] font-medium leading-relaxed text-navy-900/45">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-turquoise-600" />
                      Your details are only used to respond to this enquiry. Submitting does not confirm an appointment.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            {/* Hours */}
            <Reveal delay={120}>
              <div className="rounded-[2rem] bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-8 text-white shadow-2xl">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="flex items-center gap-2.5 text-xl font-extrabold">
                    <Clock3 className="h-5.5 w-5.5 text-turquoise-300" /> Opening hours
                  </h2>
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-extrabold",
                      openStatus.open ? "bg-turquoise-500/15 text-turquoise-300 ring-1 ring-turquoise-400/30" : "bg-white/10 text-white/60 ring-1 ring-white/15",
                    )}
                  >
                    <span className={cn("h-2 w-2 rounded-full", openStatus.open ? "animate-pulse bg-turquoise-400" : "bg-white/40")} />
                    {openStatus.label}
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {clinic.hours.map((h) => (
                    <li key={h.days} className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-3 text-[14px] last:border-0 last:pb-0">
                      <span className="font-semibold text-white/70">
                        {h.days}
                        {h.note && <span className="mt-0.5 block text-[11px] font-medium text-turquoise-300/80">{h.note}</span>}
                      </span>
                      <span className="shrink-0 text-right font-extrabold text-white">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => openBooking()} className="btn-primary mt-7 w-full">
                  <CalendarDays className="h-5 w-5" /> Book Appointment
                </button>
              </div>
            </Reveal>

            {/* Emergency */}
            <Reveal delay={200}>
              <div className="flex items-start gap-4 rounded-[2rem] border-2 border-red-200 bg-red-50 p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-red-500 text-white shadow-[0_12px_30px_-8px_rgba(239,68,68,0.6)]">
                  <Siren className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-[16.5px] font-extrabold text-red-900">Dental emergency?</h2>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-red-900/70">
                    Existing patients have 24/7 emergency advice. New patients in pain get same-day emergency slots where possible.
                  </p>
                  <a href={clinic.phoneHref} className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-red-700 underline-offset-4 hover:underline">
                    <Phone className="h-4 w-4" /> Call {clinic.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section-pad !pt-4">
        <div className="container-x">
          <SectionHeading
            eyebrow="Find Us on the Map"
            title={
              <>
                42 Park Lane, <span className="italic text-turquoise-600">Mayfair</span>
              </>
            }
            description="A five-minute walk from Marble Arch and Hyde Park Corner stations, with complimentary valet parking at the clinic entrance."
          />
          <Reveal className="mt-12">
            <div className="card overflow-hidden p-2.5">
              <iframe
                title="Google Maps location of Pearl Dental Studio, 42 Park Lane, Mayfair, London W1K 1PW"
                src={clinic.mapsEmbedUrl}
                className="h-[420px] w-full rounded-[1.4rem] border-0 sm:h-[480px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
          <Reveal className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a href={clinic.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-navy px-9 py-4 text-base">
              <Navigation className="h-5 w-5" /> Get Directions
            </a>
            <button type="button" onClick={() => openBooking()} className="btn-primary px-9 py-4 text-base">
              <CalendarDays className="h-5 w-5" /> Book Appointment
            </button>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-9 py-4 text-base">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp Contact
            </a>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-pearl">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            align="left"
            eyebrow="Good to Know"
            title={
              <>
                Frequently Asked <span className="italic text-turquoise-600">Questions</span>
              </>
            }
            description="Everything you need to know before your first visit. Can't find your answer? Message us directly — we reply quickly."
          />
          <div className="space-y-3.5">
            {generalFaqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={faq.q} delay={i * 60}>
                  <div className={cn("overflow-hidden rounded-2xl border transition-colors duration-300", open ? "border-turquoise-300 bg-white" : "border-navy-900/[0.08] bg-white/70")}>
                    <button type="button" onClick={() => setOpenFaq(open ? null : i)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                      <span className="text-[15.5px] font-extrabold text-navy-900">{faq.q}</span>
                      <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300", open ? "rotate-180 bg-turquoise-500 text-white" : "bg-navy-50 text-navy-900")}>
                        {open ? <Minus className="h-4.5 w-4.5" /> : <Plus className="h-4.5 w-4.5" />}
                      </span>
                    </button>
                    <div className={cn("grid transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-[14.5px] leading-[1.85] text-navy-900/65">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
