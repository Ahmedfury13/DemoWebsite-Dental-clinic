import { Link } from "react-router-dom";
import {
  ArrowRight,
  HeartHandshake,
  Sparkles,
  Check,
  Microscope,
  CalendarDays,
  Users,
  Award,
  GraduationCap,
} from "lucide-react";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import SmartImage from "@/components/SmartImage";
import { Reveal } from "@/components/Reveal";
import { brandImages, missionVision, coreValues, careApproach, technology, facilities, doctors } from "@/data/content";
import { useBooking } from "@/components/BookingModal";

export default function About() {
  const { openBooking } = useBooking();

  return (
    <>
      <Seo
        title="About Us"
        description="Discover the story, mission and values of Pearl Dental Studio — a premium Mayfair dental clinic with specialist dentists, advanced digital technology and five-star patient care."
      />

      <PageHero
        breadcrumb="About Us"
        title="The Studio Behind"
        highlight="Your Smile"
        subtitle="Founded in 2009, Pearl Dental Studio has grown from a single chair into London's most talked-about private dental destination — while keeping the warmth of a family practice."
        image={brandImages.receptionLuxury}
      />

      {/* ===================== STORY ===================== */}
      <section className="section-pad relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-turquoise-100/60 blur-[120px]" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="overflow-hidden rounded-[2.5rem] shadow-2xl shadow-navy-900/20 ring-8 ring-white">
                <SmartImage
                  src={brandImages.careConsultation}
                  alt="The Pearl Dental Studio team caring for a patient in the modern Mayfair clinic"
                  wrapperClassName="aspect-[4/3.4] sm:aspect-[5/4]"
                  eager
                />
              </div>
              <div className="absolute -bottom-8 -right-2 w-44 overflow-hidden rounded-[1.75rem] shadow-2xl ring-8 ring-white sm:-right-6 sm:w-60">
                <SmartImage src={brandImages.treatmentSuite} alt="Advanced digital treatment suite at Pearl Dental Studio" wrapperClassName="aspect-[4/3]" />
              </div>
              <div className="absolute -left-3 -top-7 rounded-3xl bg-navy-900 px-6 py-5 text-center text-white shadow-2xl sm:-left-8">
                <p className="font-display text-4xl font-bold text-turquoise-300">16</p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/60">Years of care</p>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title={
                <>
                  Luxury Dental Care, <span className="italic text-turquoise-600">Grounded in Warmth</span>
                </>
              }
            />
            <div className="mt-6 space-y-5 text-[15.5px] leading-[1.85] text-navy-900/65">
              <p>
                Pearl Dental Studio began with a simple frustration from our founder, <strong className="text-navy-900">Dr Amelia Hart</strong>:
                too many dental visits felt rushed, clinical and impersonal. In 2009 she opened a boutique practice on
                Park Lane with one promise — to treat every patient like a guest in her own home, and every smile as a
                masterpiece.
              </p>
              <p>
                Today our studio houses eight private treatment suites, an in-house ceramic laboratory and a team of six
                specialist clinicians covering every discipline of modern dentistry. We have cared for over{" "}
                <strong className="text-navy-900">24,000 patients</strong>, completed more than{" "}
                <strong className="text-navy-900">52,000 treatments</strong>, and retained the same concierge spirit
                that built our reputation.
              </p>
              <p>
                Whether you visit us for a routine hygiene appointment or a full smile transformation, you will find the
                same meticulous standards, transparent advice and genuine kindness.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: Users, value: "24k+", label: "Patients" },
                { icon: GraduationCap, value: "6", label: "Specialists" },
                { icon: Award, value: "4.9★", label: "Rating" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-pearl p-4 text-center ring-1 ring-navy-900/[0.06]">
                  <item.icon className="mx-auto h-5 w-5 text-turquoise-600" />
                  <p className="mt-2 font-display text-2xl font-bold text-navy-900">{item.value}</p>
                  <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-navy-900/50">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <button type="button" onClick={() => openBooking()} className="btn-primary px-8 py-4" aria-haspopup="dialog">
                <CalendarDays className="h-5 w-5" /> Visit the studio
              </button>
              <Link to="/doctors" className="btn-outline px-8 py-4">
                Meet our doctors <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== MISSION & VISION ===================== */}
      <section className="relative overflow-hidden bg-pearl py-20 sm:py-24">
        <div className="container-x grid gap-7 lg:grid-cols-2">
          <Reveal>
            <article className="card group relative h-full overflow-hidden p-9 sm:p-12">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-turquoise-100/70 blur-2xl transition-all duration-700 group-hover:scale-125" aria-hidden="true" />
              <span className="relative grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-turquoise-400 to-turquoise-600 text-white shadow-glow">
                <HeartHandshake className="h-8 w-8" />
              </span>
              <h2 className="relative mt-7 font-display text-3xl font-semibold text-navy-900">Our Mission</h2>
              <p className="relative mt-4 text-[15.5px] leading-[1.85] text-navy-900/65">{missionVision.mission}</p>
            </article>
          </Reveal>
          <Reveal delay={140}>
            <article className="card group relative h-full overflow-hidden bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-9 text-white sm:p-12">
              <div className="dot-grid-light absolute inset-0 opacity-20" aria-hidden="true" />
              <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-turquoise-500/20 blur-2xl transition-all duration-700 group-hover:scale-125" aria-hidden="true" />
              <span className="relative grid h-16 w-16 place-items-center rounded-3xl bg-white/10 text-turquoise-300 ring-1 ring-white/15">
                <Sparkles className="h-8 w-8" />
              </span>
              <h2 className="relative mt-7 font-display text-3xl font-semibold">Our Vision</h2>
              <p className="relative mt-4 text-[15.5px] leading-[1.85] text-white/70">{missionVision.vision}</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ===================== CORE VALUES ===================== */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Stand For"
            title={
              <>
                Values That Shape <span className="italic text-turquoise-600">Every Visit</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, i) => (
              <Reveal key={value.title} delay={i * 90} className="h-full">
                <article className="group h-full rounded-[1.75rem] border border-navy-900/[0.07] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-turquoise-200 hover:shadow-card">
                  <span className="font-display text-5xl font-bold text-turquoise-100 transition-colors duration-500 group-hover:text-turquoise-300">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold tracking-tight text-navy-900">{value.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-navy-900/60">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== OUR APPROACH ===================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-turquoise-50/60 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Approach"
            title={
              <>
                A Calm, Clear Path to <span className="italic text-turquoise-600">Your Best Smile</span>
              </>
            }
            description="No jargon, no pressure — just a structured five-step journey designed around understanding you first."
          />
          <div className="relative mt-16">
            <div className="absolute left-0 right-0 top-9 hidden h-0.5 bg-gradient-to-r from-transparent via-turquoise-300 to-transparent lg:block" aria-hidden="true" />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {careApproach.map((step, i) => (
                <Reveal key={step.title} delay={i * 110}>
                  <li className="relative flex h-full flex-col items-center text-center lg:items-start lg:text-left">
                    <span className="relative z-10 grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-white font-display text-2xl font-bold text-turquoise-700 shadow-card ring-4 ring-turquoise-100">
                      {i + 1}
                    </span>
                    <h3 className="mt-5 text-[16.5px] font-extrabold leading-snug text-navy-900">{step.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-navy-900/60">{step.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ===================== TECHNOLOGY ===================== */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
        <div className="absolute inset-0 opacity-25" aria-hidden="true">
          <SmartImage src={brandImages.treatmentSuite} alt="" wrapperClassName="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/92 to-navy-950" aria-hidden="true" />
        <div className="dot-grid-light absolute inset-0 opacity-[0.14]" aria-hidden="true" />

        <div className="container-x relative">
          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                light
                eyebrow="Technology & Equipment"
                title={
                  <>
                    Precision Tools for <span className="italic text-turquoise-300">Exceptional Results</span>
                  </>
                }
                description="We invest continuously in the same technology used by world-leading dental hospitals — meaning faster, safer and more comfortable treatment for you."
              />
              <Reveal delay={200}>
                <div className="mt-9 overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/10">
                  <SmartImage src={brandImages.heroClinic} alt="Pearl Dental Studio treatment room equipped with modern dental technology" wrapperClassName="aspect-[16/10]" />
                </div>
              </Reveal>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {technology.map((tech, i) => (
                <Reveal key={tech.name} delay={(i % 2) * 100 + Math.floor(i / 2) * 60}>
                  <article className="group h-full rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/[0.1] hover:ring-turquoise-400/40">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-turquoise-500/15 text-turquoise-300 ring-1 ring-turquoise-400/25 transition-transform duration-500 group-hover:scale-110">
                      <Microscope className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-[16.5px] font-extrabold">{tech.name}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{tech.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FACILITIES ===================== */}
      <section className="section-pad bg-pearl">
        <div className="container-x">
          <SectionHeading
            eyebrow="Clinic Facilities"
            title={
              <>
                Every Detail Designed for <span className="italic text-turquoise-600">Your Comfort</span>
              </>
            }
            description="From our sterilisation centre to the children's corner, the studio is built around safety, accessibility and calm."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, i) => (
              <Reveal key={facility.title} delay={(i % 3) * 90} className="h-full">
                <article className="group flex h-full items-start gap-5 rounded-[1.75rem] bg-white p-7 shadow-card ring-1 ring-navy-900/[0.05] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-24px_rgba(11,37,69,0.35)]">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-turquoise-50 to-turquoise-100 text-turquoise-700 ring-1 ring-turquoise-600/15 transition-all duration-500 group-hover:from-turquoise-500 group-hover:to-turquoise-600 group-hover:text-white group-hover:shadow-glow">
                    <facility.icon className="h-7 w-7" />
                  </span>
                  <div>
                    <h3 className="text-[16.5px] font-extrabold tracking-tight text-navy-900">{facility.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-navy-900/60">{facility.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Team strip */}
          <Reveal className="mt-16">
            <div className="card flex flex-col items-center gap-8 overflow-hidden p-8 sm:p-10 lg:flex-row lg:justify-between">
              <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
                <div className="flex -space-x-4">
                  {doctors.map((doctor) => (
                    <img
                      key={doctor.id}
                      src={doctor.image}
                      alt={doctor.name}
                      loading="lazy"
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-white transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
                    />
                  ))}
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-navy-900 sm:text-2xl">Six specialists, one shared standard</h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-navy-900/60">
                    Meet the clinicians who will look after your smile — from implants and orthodontics to children's dentistry.
                  </p>
                </div>
              </div>
              <Link to="/doctors" className="btn-navy shrink-0 px-8 py-4">
                Meet the doctors <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </Reveal>

          {/* trust ticks */}
          <Reveal className="mt-12">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {["GDC registered clinicians", "Fully insured practice", "CQC-aligned protocols", "Written treatment guarantees"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2 text-sm font-bold text-navy-900/60">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-turquoise-100 text-turquoise-700">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
