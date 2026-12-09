import { Link } from "react-router-dom";
import {
  Sparkles,
  Star,
  CalendarDays,
  Phone,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Clock3,
  Navigation,
  Quote,
  Award,
  Users,
  Mail,
  Check,
  ZoomIn,
} from "lucide-react";
import Seo from "@/components/Seo";
import { Reveal, CountUp } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import DoctorCard from "@/components/DoctorCard";
import CTASection from "@/components/CTASection";
import SmartImage from "@/components/SmartImage";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { useBooking } from "@/components/BookingModal";
import { useLightbox } from "@/components/Lightbox";
import { clinic, whatsappLink, getOpenStatus } from "@/config/clinic";
import {
  services,
  doctors,
  testimonials,
  galleryImages,
  whyChooseUs,
  brandImages,
  homeFeaturedServiceSlugs,
  homeDoctorIds,
  homeGalleryIds,
} from "@/data/content";

const marqueeItems = [
  "General Dentistry",
  "Teeth Whitening",
  "Dental Implants",
  "Invisalign®",
  "Cosmetic Veneers",
  "Pediatric Care",
  "Root Canal Therapy",
  "Crowns & Bridges",
];

const stats = [
  { value: 16, suffix: "+", decimals: 0, label: "Years of Excellence", icon: Award },
  { value: 24000, suffix: "+", decimals: 0, label: "Happy Patients", icon: Users },
  { value: 52000, suffix: "+", decimals: 0, label: "Treatments Completed", icon: Sparkles },
  { value: 4.9, suffix: "/5", decimals: 1, label: "Average Patient Rating", icon: Star },
];

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={i < rating ? "h-4 w-4 fill-amber-400 text-amber-400" : "h-4 w-4 text-navy-900/20"} />
      ))}
    </span>
  );
}

export default function Home() {
  const { openBooking } = useBooking();
  const { openLightbox } = useLightbox();
  const openStatus = getOpenStatus();

  const featuredServices = homeFeaturedServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  const featuredDoctors = homeDoctorIds
    .map((id) => doctors.find((d) => d.id === id))
    .filter((d): d is (typeof doctors)[number] => Boolean(d));
  const previewGallery = homeGalleryIds
    .map((id) => galleryImages.find((g) => g.id === id))
    .filter((g): g is (typeof galleryImages)[number] => Boolean(g));

  const openGalleryAt = (id: string) => {
    const index = galleryImages.findIndex((g) => g.id === id);
    openLightbox(galleryImages, index >= 0 ? index : 0);
  };

  return (
    <>
      <Seo
        title="Home"
        description="Pearl Dental Studio — a premium modern dental clinic in Mayfair, London. General, cosmetic, implant, orthodontic and pediatric dentistry. Book your appointment on WhatsApp today."
      />

      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-turquoise-50/70 via-white to-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-turquoise-200/45 blur-[120px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-52 top-52 h-[28rem] w-[28rem] rounded-full bg-navy-200/40 blur-[120px]" aria-hidden="true" />
        <div className="dot-grid pointer-events-none absolute right-12 top-28 hidden h-44 w-44 opacity-70 xl:block" aria-hidden="true" />

        <div className="container-x relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:py-24">
          {/* Copy */}
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex max-w-full items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-5 shadow-card ring-1 ring-navy-900/[0.06]">
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-navy-900 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-turquoise-300">
                  <Sparkles className="h-3 w-3" /> New
                </span>
                <span className="truncate text-xs font-bold text-navy-900/70 sm:text-[13px]">
                  Now welcoming new patients in {clinic.area}
                </span>
              </span>
            </Reveal>

            <Reveal delay={110}>
              <h1 className="mt-6 font-display text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.02em] text-navy-950 sm:text-6xl lg:text-[4.35rem]">
                A Healthier{" "}
                <span className="relative inline-block whitespace-nowrap text-turquoise-600">
                  Smile
                  <svg className="absolute -bottom-1.5 left-0 w-full sm:-bottom-2.5" viewBox="0 0 220 14" fill="none" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 10C60 3 160 3 217 9" stroke="#2ec4b6" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
                  </svg>
                </span>{" "}
                Starts Here.
              </h1>
            </Reveal>

            <Reveal delay={210}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-navy-900/60 sm:text-lg">
                {clinic.name} brings together specialist dentists, digital technology and five-star comfort to craft
                smiles that last a lifetime. <strong className="font-extrabold text-navy-900">{clinic.tagline}</strong>
              </p>
            </Reveal>

            <Reveal delay={310}>
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <button type="button" onClick={() => openBooking()} className="btn-primary px-8 py-4 text-base" aria-haspopup="dialog">
                  <CalendarDays className="h-5 w-5" /> Book Appointment
                </button>
                <a href={clinic.phoneHref} className="btn-outline px-7 py-4 text-base">
                  <Phone className="h-5 w-5" /> Call Now
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-7 py-4 text-base">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={420}>
              <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex shrink-0 -space-x-3">
                    {featuredDoctors.map((doctor) => (
                      <img
                        key={doctor.id}
                        src={doctor.image}
                        alt={doctor.name}
                        loading="lazy"
                        className="h-11 w-11 rounded-full object-cover ring-[3px] ring-white"
                      />
                    ))}
                  </div>
                  <div className="min-w-0">
                    <Stars />
                    <p className="mt-1 text-xs font-bold leading-relaxed text-navy-900/60">
                      <span className="text-navy-900">{clinic.rating}/5</span> from {clinic.reviewCount}+ verified reviews
                    </p>
                  </div>
                </div>
                <div className="hidden h-11 w-px bg-navy-900/10 sm:block" aria-hidden="true" />
                <div className="flex items-center gap-2.5 text-sm font-extrabold text-navy-900/70">
                  <ShieldCheck className="h-7 w-7 shrink-0 text-turquoise-600" />
                  GDC-Registered<br className="hidden" /> Specialists
                </div>
              </div>
            </Reveal>
          </div>

          {/* Imagery */}
          <Reveal delay={260} className="relative">
            <div className="relative mx-auto max-w-[560px] lg:max-w-none">
              <div className="absolute -inset-5 rounded-[3.2rem] bg-gradient-to-br from-turquoise-200/60 to-navy-200/40 blur-2xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2.25rem] shadow-2xl shadow-navy-900/25 ring-8 ring-white sm:rounded-[2.75rem]">
                <SmartImage
                  src={brandImages.heroClinic}
                  alt="Luxurious, spotless treatment suite at Pearl Dental Studio with a navy dental chair, marble floors and golden daylight"
                  eager
                  wrapperClassName="aspect-[4/4.3] sm:aspect-[5/4.4] lg:aspect-[4/4.6]"
                />
              </div>

              {/* Rating card */}
              <div className="absolute -left-2 top-7 animate-float rounded-3xl bg-white/95 p-3.5 shadow-soft backdrop-blur sm:-left-7 sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-turquoise-500 text-white shadow-glow sm:h-12 sm:w-12">
                    <Star className="h-6 w-6 fill-current" />
                  </span>
                  <div>
                    <p className="text-lg font-extrabold leading-none text-navy-900 sm:text-xl">4.9 / 5</p>
                    <p className="mt-1.5 text-[10.5px] font-bold text-navy-900/55 sm:text-[11.5px]">486+ patient reviews</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp availability card */}
              <div className="absolute -bottom-6 -right-1 animate-float-slow rounded-3xl bg-navy-900 p-4 text-white shadow-2xl sm:-right-6 sm:p-5">
                <div className="flex items-center gap-3.5">
                  <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-whatsapp text-white sm:h-12 sm:w-12">
                    <WhatsAppIcon className="h-6 w-6" />
                    <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-navy-900 bg-turquoise-400" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-extrabold sm:text-sm">Same-week appointments</p>
                    <p className="mt-0.5 text-[11px] font-medium text-white/60 sm:text-[11.5px]">Emergency slots available today</p>
                  </div>
                </div>
              </div>

              {/* Experience badge */}
              <div className="absolute -right-3 -top-6 hidden rotate-3 rounded-3xl bg-white px-5 py-4 text-center shadow-soft ring-1 ring-navy-900/5 sm:block lg:-right-9">
                <p className="font-display text-[1.9rem] font-bold leading-none text-turquoise-600">16+</p>
                <p className="mt-1.5 text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-navy-900/50">Years of care</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Marquee */}
        <div className="relative border-t border-navy-900/[0.07] bg-white/70 py-6 backdrop-blur" aria-hidden="true">
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className="flex w-max animate-marquee items-center">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={`${item}-${i}`} className="flex items-center">
                  <span className="whitespace-nowrap px-8 text-[13px] font-extrabold uppercase tracking-[0.24em] text-navy-900/35 sm:text-sm">
                    {item}
                  </span>
                  <Sparkles className="h-4 w-4 shrink-0 text-turquoise-400" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================ STATS ============================ */}
      <section className="relative overflow-hidden bg-gradient-to-r from-navy-900 via-navy-950 to-navy-900 py-14 sm:py-16" aria-label="Clinic statistics">
        <div className="dot-grid-light absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-turquoise-500/15 blur-[100px]" aria-hidden="true" />
        <div className="container-x relative grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 90} className="text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.07] text-turquoise-300 ring-1 ring-white/10">
                <stat.icon className="h-6 w-6" />
              </span>
              <p className="mt-4 font-display text-4xl font-bold text-white sm:text-[2.9rem] sm:leading-none">
                <CountUp to={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </p>
              <p className="mt-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/50 sm:text-xs">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ========================= FEATURED SERVICES ========================= */}
      <section className="section-pad relative">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Complete Dental Care, <span className="italic text-turquoise-600">Under One Roof</span>
              </>
            }
            description="From routine hygiene to full smile makeovers, every treatment is delivered by specialist dentists using the latest digital technology."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/services" className="btn-navy px-9 py-4 text-base">
              View all 10 services <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ========================= WHY CHOOSE US ========================= */}
      <section className="section-pad relative overflow-hidden bg-pearl">
        <div className="dot-grid pointer-events-none absolute left-0 top-24 h-52 w-52 opacity-60" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
          {/* Image collage */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none">
              <div className="overflow-hidden rounded-[2.5rem] shadow-2xl shadow-navy-900/20 ring-8 ring-white">
                <SmartImage
                  src={brandImages.careConsultation}
                  alt="Friendly Pearl Dental Studio dentist consulting a relaxed patient"
                  wrapperClassName="aspect-[4/4.4] sm:aspect-[5/4.2]"
                />
              </div>
              <div className="absolute -bottom-10 -right-2 hidden w-56 overflow-hidden rounded-[1.75rem] shadow-2xl ring-8 ring-white sm:block lg:-right-8 lg:w-64">
                <SmartImage src={brandImages.receptionLuxury} alt="Elegant Pearl Dental Studio reception lounge" wrapperClassName="aspect-[4/3]" />
              </div>
              <div className="absolute -left-3 bottom-10 flex items-center gap-3 rounded-3xl bg-white/95 p-4 shadow-soft backdrop-blur sm:-left-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-turquoise-500 text-white shadow-glow">
                  <HeartIcon />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-navy-900">Pain-free promise</p>
                  <p className="text-[11px] font-semibold text-navy-900/55">Gentle, anxious-patient experts</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy + features */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Why Pearl Dental Studio"
              title={
                <>
                  Dentistry Reimagined Around <span className="italic text-turquoise-600">You</span>
                </>
              }
              description="We believe a visit to the dentist should feel less like an appointment and more like hospitality — without ever compromising clinical excellence."
            />
            <div className="mt-10 grid gap-x-7 gap-y-8 sm:grid-cols-2">
              {whyChooseUs.map((item, i) => (
                <Reveal key={item.title} delay={(i % 2) * 90} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-turquoise-600 shadow-card ring-1 ring-navy-900/[0.06]">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-extrabold leading-snug text-navy-900">{item.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy-900/60">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/about" className="btn-navy px-8 py-4">
                  Discover our story <ArrowRight className="h-5 w-5" />
                </Link>
                <button type="button" onClick={() => openBooking()} className="btn-outline px-8 py-4" aria-haspopup="dialog">
                  <CalendarDays className="h-5 w-5" /> Book a visit
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================= DOCTORS PREVIEW ========================= */}
      <section className="section-pad relative overflow-hidden">
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-turquoise-100/50 blur-[110px]" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Meet Our Doctors"
            title={
              <>
                Specialists Who Treat You Like <span className="italic text-turquoise-600">Family</span>
              </>
            }
            description="Our GDC-registered clinicians bring decades of combined experience across implants, orthodontics, cosmetic and pediatric dentistry."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDoctors.map((doctor, i) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={i} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/doctors" className="btn-outline px-9 py-4 text-base">
              Meet all 6 specialists <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ========================= TESTIMONIALS ========================= */}
      <section className="section-pad relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950">
        <div className="dot-grid-light absolute inset-0 opacity-[0.16]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-turquoise-500/15 blur-[130px]" aria-hidden="true" />
        <div className="container-x relative">
          <div className="flex flex-col items-end justify-between gap-6 lg:flex-row">
            <SectionHeading
              align="left"
              light
              eyebrow="Patient Stories"
              title={
                <>
                  Smiles That Speak <span className="italic text-turquoise-300">For Us</span>
                </>
              }
              description="Over 480 verified five-star reviews from patients across London — here are just a few of their stories."
              className="!max-w-2xl"
            />
            <Reveal delay={150} className="flex shrink-0 items-center gap-4 rounded-3xl bg-white/[0.06] px-6 py-5 ring-1 ring-white/10 backdrop-blur">
              <p className="font-display text-5xl font-bold text-turquoise-300">{clinic.rating}</p>
              <div>
                <Stars />
                <p className="mt-1.5 text-xs font-bold text-white/60">{clinic.reviewCount}+ Google &amp; Trustpilot reviews</p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <Reveal key={testimonial.name} delay={(i % 3) * 100} className="h-full">
                <figure className="group relative flex h-full flex-col rounded-[1.75rem] bg-white p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl sm:p-8">
                  <Quote className="absolute right-7 top-7 h-10 w-10 text-turquoise-100 transition-colors duration-500 group-hover:text-turquoise-200" aria-hidden="true" />
                  <Stars rating={testimonial.rating} />
                  <blockquote className="mt-4 flex-1 text-[14.5px] leading-[1.75] text-navy-900/70">“{testimonial.text}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-4 border-t border-navy-900/[0.07] pt-5">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br text-sm font-extrabold text-white ${testimonial.accent}`}>
                      {testimonial.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-extrabold text-navy-900">{testimonial.name}</p>
                      <p className="truncate text-xs font-semibold text-navy-900/50">{testimonial.meta}</p>
                      <p className="mt-1 inline-flex rounded-full bg-turquoise-50 px-2.5 py-0.5 text-[10.5px] font-extrabold text-turquoise-700">
                        {testimonial.treatment}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= GALLERY PREVIEW ========================= */}
      <section className="section-pad relative overflow-hidden bg-pearl">
        <div className="container-x">
          <SectionHeading
            eyebrow="Inside The Studio"
            title={
              <>
                A Space Designed for <span className="italic text-turquoise-600">Calm</span>
              </>
            }
            description="Step inside our Mayfair clinic — light-filled treatment suites, advanced technology and hospitality-led waiting spaces."
          />

          <div className="mt-14 grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[195px] lg:grid-cols-4">
            {previewGallery.map((image, i) => (
              <Reveal
                key={image.id}
                delay={i * 80}
                className={i === 0 ? "col-span-2 row-span-2 h-full" : "col-span-1 row-span-1 h-full"}
              >
                <button
                  type="button"
                  onClick={() => openGalleryAt(image.id)}
                  className="group relative block h-full w-full overflow-hidden rounded-3xl shadow-card ring-1 ring-navy-900/[0.06] focus-visible:outline-none"
                  aria-label={`Open gallery image: ${image.caption}`}
                >
                  <SmartImage
                    src={image.src}
                    alt={image.alt}
                    wrapperClassName="h-full w-full"
                    className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" aria-hidden="true" />
                  <span className="absolute right-4 top-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white/90 text-navy-900 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ZoomIn className="h-5 w-5" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-5 text-left">
                    <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-turquoise-300">{image.category}</span>
                    <span className="mt-1 block text-[13.5px] font-bold leading-snug text-white sm:text-sm">{image.caption}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Link to="/gallery" className="btn-primary px-9 py-4 text-base">
              Explore the full gallery <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ========================= LOCATION & HOURS ========================= */}
      <section className="section-pad relative">
        <div className="container-x">
          <SectionHeading
            eyebrow="Find Us"
            title={
              <>
                In the Heart of <span className="italic text-turquoise-600">Mayfair</span>
              </>
            }
            description="Five minutes from Marble Arch and Hyde Park Corner, with complimentary valet parking at our entrance."
          />

          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            {/* Map */}
            <Reveal className="h-full">
              <div className="card h-full min-h-[360px] overflow-hidden p-2.5">
                <iframe
                  title="Map showing Pearl Dental Studio at 42 Park Lane, Mayfair, London"
                  src={clinic.mapsEmbedUrl}
                  className="h-full min-h-[360px] w-full rounded-[1.4rem] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>

            {/* Info */}
            <Reveal delay={140} className="h-full">
              <div className="flex h-full flex-col rounded-[2rem] bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-8 text-white shadow-2xl sm:p-10">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold sm:text-3xl">Visit the Studio</h3>
                  <span
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                      openStatus.open ? "bg-turquoise-500/15 text-turquoise-300 ring-1 ring-turquoise-400/30" : "bg-white/10 text-white/60 ring-1 ring-white/15"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${openStatus.open ? "animate-pulse bg-turquoise-400" : "bg-white/40"}`} />
                    {openStatus.label}
                  </span>
                </div>

                <ul className="mt-7 space-y-5 text-sm">
                  <li className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/[0.07] text-turquoise-300 ring-1 ring-white/10">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-extrabold">Clinic address</p>
                      <p className="mt-1 leading-relaxed text-white/65">{clinic.address}</p>
                      <a href={clinic.directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-turquoise-300 transition-colors hover:text-turquoise-200">
                        <Navigation className="h-4 w-4" /> Get directions
                      </a>
                    </div>
                  </li>
                  <li>
                    <a href={clinic.phoneHref} className="group flex items-center gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/[0.07] text-turquoise-300 ring-1 ring-white/10 transition-colors group-hover:bg-turquoise-500 group-hover:text-white">
                        <Phone className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-extrabold">Phone</span>
                        <span className="mt-0.5 block text-white/65 transition-colors group-hover:text-white">{clinic.phoneDisplay}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/[0.07] text-turquoise-300 ring-1 ring-white/10 transition-colors group-hover:bg-whatsapp group-hover:text-white">
                        <WhatsAppIcon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-extrabold">WhatsApp</span>
                        <span className="mt-0.5 block text-white/65 transition-colors group-hover:text-white">{clinic.whatsappDisplay}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href={clinic.emailHref} className="group flex items-center gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/[0.07] text-turquoise-300 ring-1 ring-white/10 transition-colors group-hover:bg-turquoise-500 group-hover:text-white">
                        <Mail className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-extrabold">Email</span>
                        <span className="mt-0.5 block truncate text-white/65 transition-colors group-hover:text-white">{clinic.email}</span>
                      </span>
                    </a>
                  </li>
                </ul>

                <div className="mt-7 rounded-2xl bg-white/[0.05] p-5 ring-1 ring-white/10">
                  <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-turquoise-300">
                    <Clock3 className="h-4 w-4" /> Opening hours
                  </p>
                  <ul className="mt-3.5 space-y-2.5">
                    {clinic.hours.map((h) => (
                      <li key={h.days} className="flex items-center justify-between gap-3 text-[13.5px]">
                        <span className="font-semibold text-white/70">{h.days}</span>
                        <span className="text-right font-extrabold text-white">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={() => openBooking()} className="btn-primary flex-1" aria-haspopup="dialog">
                    <CalendarDays className="h-5 w-5" /> Book Appointment
                  </button>
                  <a href={clinic.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost-light flex-1">
                    <Navigation className="h-4.5 w-4.5" /> Directions
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================= FINAL CTA ========================= */}
      <CTASection />

      {/* tiny reassurance strip */}
      <div className="border-t border-navy-900/[0.06] bg-white pb-10">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-bold text-navy-900/45">
          {["No hidden fees", "0% finance available", "Free initial consultation", "Same-day emergencies"].map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-turquoise-600" /> {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
      <path d="M12 21s-7.5-4.7-10-9.3C.4 8.6 2.3 5 5.8 5c2 0 3.4 1.1 4.2 2.4h4c.8-1.3 2.2-2.4 4.2-2.4 3.5 0 5.4 3.6 3.8 6.7C19.5 16.3 12 21 12 21z" opacity="0" />
      <path d="M12 20.3s-7.2-4.5-9.5-8.9C1 8.2 2.8 4.9 6 4.9c1.9 0 3.3 1 4 2.2.4.7 1.4.7 1.8 0 .7-1.2 2.1-2.2 4-2.2 3.2 0 5 3.3 3.5 6.5-2.3 4.4-7.3 8.9-7.3 8.9z" />
    </svg>
  );
}
