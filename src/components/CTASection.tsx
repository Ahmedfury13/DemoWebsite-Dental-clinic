import { CalendarDays, Phone, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { clinic, whatsappLink } from "@/config/clinic";
import { useBooking } from "./BookingModal";
import { WhatsAppIcon } from "./BrandIcons";
import SmartImage from "./SmartImage";
import { Reveal } from "./Reveal";
import { brandImages } from "@/data/content";

/** Reusable premium appointment CTA band used across all pages. */
export default function CTASection() {
  const { openBooking } = useBooking();

  return (
    <section className="section-pad relative" aria-label="Book an appointment">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 px-6 py-14 text-center shadow-2xl shadow-navy-900/30 sm:rounded-[2.75rem] sm:px-12 sm:py-20">
            <div className="absolute inset-0 opacity-20" aria-hidden="true">
              <SmartImage src={brandImages.heroClinic} alt="" wrapperClassName="h-full w-full" className="animate-kenburns" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-900/50" aria-hidden="true" />
            <div className="dot-grid-light absolute inset-0 opacity-25" aria-hidden="true" />

            <div className="relative mx-auto max-w-3xl">
              <p className="eyebrow-light justify-center">
                <Sparkles className="h-4 w-4" /> Begin your journey
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-white sm:text-5xl">
                Ready for a Healthier, <span className="italic text-turquoise-300">Brighter</span> Smile?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-lg">
                Join over 24,000 patients who trust Pearl Dental Studio. Your first visit includes a comprehensive exam,
                digital scan and a personalised treatment plan.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <button type="button" onClick={() => openBooking()} className="btn-primary w-full sm:w-auto">
                  <CalendarDays className="h-5 w-5" /> Book Appointment
                </button>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full sm:w-auto"
                  aria-label="Chat with Pearl Dental Studio on WhatsApp"
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
                </a>
                <a href={clinic.phoneHref} className="btn-ghost-light w-full sm:w-auto">
                  <Phone className="h-4.5 w-4.5" /> {clinic.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex flex-col items-center justify-center gap-x-7 gap-y-2.5 text-xs font-semibold text-white/55 sm:flex-row sm:text-[13px]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-turquoise-300" /> {clinic.address}
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-turquoise-300" /> No obligation · Transparent pricing
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
