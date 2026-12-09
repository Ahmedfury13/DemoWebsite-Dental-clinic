import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Tag,
  CalendarDays,
  Phone,
  Check,
  Plus,
  Minus,
  ShieldCheck,
  Sparkles,
  CircleCheck,
} from "lucide-react";
import Seo from "@/components/Seo";
import SmartImage from "@/components/SmartImage";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/content";
import { useBooking } from "@/components/BookingModal";
import { whatsappLink, clinic } from "@/config/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { cn } from "@/utils/cn";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { openBooking } = useBooking();

  if (!service) {
    return (
      <>
        <Seo title="Service Not Found" description="The requested dental treatment could not be found at Pearl Dental Studio." />
        <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-navy-50 text-navy-900/40">
            <Sparkles className="h-10 w-10" />
          </span>
          <h1 className="mt-7 font-display text-4xl font-semibold text-navy-900">Treatment not found</h1>
          <p className="mt-3 max-w-md text-navy-900/60">
            The treatment you are looking for may have moved. Browse our full range of dental services instead.
          </p>
          <Link to="/services" className="btn-primary mt-8">
            <ArrowLeft className="h-5 w-5" /> Back to all services
          </Link>
        </section>
      </>
    );
  }

  const Icon = service.icon;
  const related = services.filter((s) => s.slug !== service.slug && s.category === service.category).concat(
    services.filter((s) => s.slug !== service.slug && s.category !== service.category),
  ).slice(0, 3);

  return (
    <>
      <Seo title={service.title} description={service.short} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0" aria-hidden="true">
          <SmartImage src={service.image} alt={`${service.title} at Pearl Dental Studio`} eager wrapperClassName="h-full w-full" className="opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/85 to-navy-900/60" />
        </div>
        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-white/55">
              <Link to="/" className="transition hover:text-turquoise-300">Home</Link>
              <span>/</span>
              <Link to="/services" className="transition hover:text-turquoise-300">Services</Link>
              <span>/</span>
              <span className="text-turquoise-300" aria-current="page">{service.title}</span>
            </nav>

            <div className="mt-7 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-turquoise-500/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-turquoise-300 ring-1 ring-turquoise-400/25">
                    <Icon className="h-4 w-4" /> {service.category} Dentistry
                  </span>
                </div>
                <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">
                  {service.title}
                </h1>
                <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-white/70">{service.short}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-[13px] font-bold text-white/85 ring-1 ring-white/12">
                    <Clock3 className="h-4 w-4 text-turquoise-300" /> {service.duration}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-[13px] font-bold text-white/85 ring-1 ring-white/12">
                    <Tag className="h-4 w-4 text-turquoise-300" /> From {service.priceFrom}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-[13px] font-bold text-white/85 ring-1 ring-white/12">
                    <ShieldCheck className="h-4 w-4 text-turquoise-300" /> Specialist-led
                  </span>
                </div>
              </div>

              <button type="button" onClick={() => openBooking({ service: service.title })} className="btn-primary shrink-0 px-9 py-4 text-base" aria-haspopup="dialog">
                <CalendarDays className="h-5 w-5" /> Book this treatment
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Content + booking card */}
      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-14">
          {/* Main column */}
          <div>
            <Reveal>
              <h2 className="font-display text-3xl font-semibold text-navy-900">Treatment overview</h2>
              <p className="mt-5 text-[15.5px] leading-[1.9] text-navy-900/65">{service.description}</p>
            </Reveal>

            <Reveal delay={100}>
              <h3 className="mt-12 text-2xl font-extrabold tracking-tight text-navy-900">What's included</h3>
              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 rounded-2xl bg-pearl px-5 py-4 ring-1 ring-navy-900/[0.05]">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-turquoise-500 text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-[14px] font-semibold leading-relaxed text-navy-900/75">{feature}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <h3 className="mt-14 text-2xl font-extrabold tracking-tight text-navy-900">Your patient journey</h3>
              <ol className="mt-7 space-y-0">
                {service.process.map((step, i) => (
                  <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                    {i < service.process.length - 1 && (
                      <span className="absolute left-[27px] top-14 h-[calc(100%-3.5rem)] w-0.5 bg-gradient-to-b from-turquoise-300 to-turquoise-100" aria-hidden="true" />
                    )}
                    <span className="z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white font-display text-xl font-bold text-turquoise-700 shadow-card ring-1 ring-turquoise-600/15">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1.5">
                      <h4 className="text-[16.5px] font-extrabold text-navy-900">{step.title}</h4>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-navy-900/60">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* FAQ */}
            <div className="mt-14">
              <h3 className="text-2xl font-extrabold tracking-tight text-navy-900">Frequently asked questions</h3>
              <div className="mt-6 space-y-3.5">
                {service.faqs.map((faq, i) => {
                  const open = openFaq === i;
                  return (
                    <Reveal key={faq.q} delay={i * 60}>
                      <div className={cn("overflow-hidden rounded-2xl border transition-colors duration-300", open ? "border-turquoise-300 bg-turquoise-50/50" : "border-navy-900/[0.08] bg-white")}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(open ? null : i)}
                          aria-expanded={open}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                        >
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
          </div>

          {/* Sticky booking sidebar */}
          <aside className="lg:sticky lg:top-[132px] lg:self-start xl:top-[140px]">
            <Reveal delay={150}>
              <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_-30px_rgba(11,37,69,0.45)] ring-1 ring-navy-900/[0.07]">
                <div className="relative bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-7 text-white">
                  <div className="dot-grid-light absolute inset-0 opacity-20" aria-hidden="true" />
                  <p className="relative text-[11px] font-extrabold uppercase tracking-[0.22em] text-turquoise-300">Treatment investment</p>
                  <p className="relative mt-2 flex items-end gap-2">
                    <span className="font-display text-5xl font-bold">{service.priceFrom}</span>
                    <span className="pb-1.5 text-sm font-semibold text-white/60">from / treatment</span>
                  </p>
                  <p className="relative mt-2 text-[12.5px] font-medium text-white/55">0% interest-free finance available on eligible treatments</p>
                </div>
                <div className="p-7">
                  <ul className="space-y-3.5 text-[14px] font-semibold text-navy-900/75">
                    {[
                      `Duration: ${service.duration}`,
                      "Free initial treatment plan",
                      "Specialist dentist & digital diagnostics",
                      "Written guarantee on restorations",
                      "Flexible evening & weekend slots",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-turquoise-600" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button type="button" onClick={() => openBooking({ service: service.title })} className="btn-primary mt-7 w-full py-4" aria-haspopup="dialog">
                    <CalendarDays className="h-5 w-5" /> Book Appointment
                  </button>
                  <a href={whatsappLink(`Hello Pearl Dental Studio, I would like to enquire about ${service.title}.`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-3 w-full">
                    <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
                  </a>
                  <a href={clinic.phoneHref} className="btn-outline mt-3 w-full">
                    <Phone className="h-4.5 w-4.5" /> {clinic.phoneDisplay}
                  </a>
                  <p className="mt-5 flex items-start justify-center gap-2 text-center text-[11.5px] font-medium leading-relaxed text-navy-900/45">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-turquoise-600" />
                    No appointment is confirmed until our team checks availability with you.
                  </p>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section className="section-pad !pt-4">
        <div className="container-x">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow"><Sparkles className="h-4 w-4" /> Keep exploring</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">Related treatments</h2>
            </div>
            <Link to="/services" className="btn-outline !py-3">
              All services <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          </div>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((relatedService, i) => (
              <ServiceCard key={relatedService.slug} service={relatedService} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
