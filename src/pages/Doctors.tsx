import { Link } from "react-router-dom";
import { CalendarDays, Phone, GraduationCap, Languages, Star, ArrowRight } from "lucide-react";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import DoctorCard from "@/components/DoctorCard";
import CTASection from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { doctors, brandImages } from "@/data/content";
import { useBooking } from "@/components/BookingModal";
import { clinic } from "@/config/clinic";

const teamHighlights = [
  { icon: GraduationCap, title: "World-class training", text: "King's College London, UCL, Edinburgh and Milan alumni." },
  { icon: Star, title: "4.9/5 patient rating", text: "Hundreds of verified five-star reviews across the team." },
  { icon: Languages, title: "Multilingual care", text: "English, Portuguese, Spanish, Italian, Hindi, Mandarin and Yoruba." },
];

export default function Doctors() {
  const { openBooking } = useBooking();

  return (
    <>
      <Seo
        title="Our Doctors"
        description="Meet the specialist dentists at Pearl Dental Studio in Mayfair, London — implants, orthodontics, cosmetic, endodontic, pediatric and prosthodontic experts with years of experience."
      />

      <PageHero
        breadcrumb="Doctors"
        title="Meet Our Expert"
        highlight="Dentists"
        subtitle="A team of GDC-registered specialists united by one standard: clinical excellence delivered with genuine warmth."
        image={brandImages.careConsultation}
      />

      {/* Team highlights */}
      <section className="border-b border-navy-900/[0.07] bg-white">
        <div className="container-x grid gap-6 py-12 sm:grid-cols-3">
          {teamHighlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 100} className="flex items-start gap-4">
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-turquoise-50 p-3.5 text-turquoise-700 ring-1 ring-turquoise-600/15">
                <item.icon className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-[16px] font-extrabold text-navy-900">{item.title}</h2>
                <p className="mt-1 text-[13.5px] leading-relaxed text-navy-900/60">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Doctor grid */}
      <section className="section-pad bg-pearl">
        <div className="container-x">
          <SectionHeading
            eyebrow="The Clinical Team"
            title={
              <>
                Six Specialists, <span className="italic text-turquoise-600">One Smile Goal</span>
              </>
            }
            description="Each profile below is a real-style placeholder ready to be replaced with your team's details, photography and biographies."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor, i) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={i} detailed />
            ))}
          </div>
        </div>
      </section>

      {/* Second opinion band */}
      <section className="relative overflow-hidden bg-gradient-to-r from-turquoise-600 via-turquoise-500 to-turquoise-600 py-16 text-white sm:py-20">
        <div className="dot-grid-light absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="container-x relative flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
          <Reveal>
            <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Want a specialist's opinion before you decide?
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/85">
              Book a new-patient consultation with full examination, digital scan and a clear, itemised treatment plan —
              with no pressure to proceed.
            </p>
          </Reveal>
          <Reveal delay={140} className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <button
              type="button"
              onClick={() => openBooking()}
              className="btn bg-white px-8 py-4 text-base font-extrabold text-turquoise-700 shadow-2xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-900 hover:text-white"
            >
              <CalendarDays className="h-5 w-5" /> Book a consultation
            </button>
            <a href={clinic.phoneHref} className="btn border-2 border-white/50 bg-white/10 px-8 py-4 text-base text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-turquoise-700">
              <Phone className="h-5 w-5" /> {clinic.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Careers / join strip */}
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <div className="card flex flex-col items-center justify-between gap-6 p-8 text-center sm:p-10 lg:flex-row lg:text-left">
              <div className="flex items-center gap-5">
                <span className="hidden h-16 w-16 shrink-0 place-items-center rounded-3xl bg-navy-900 text-turquoise-300 sm:grid">
                  <GraduationCap className="h-8 w-8" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">Are you a dental professional?</h2>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-navy-900/60">
                    We are always looking for exceptional dentists, hygienists and nurses to join the Pearl family. Send
                    your CV and a short introduction to our careers team.
                  </p>
                </div>
              </div>
              <Link to="/contact" className="btn-outline shrink-0">
                Contact our team <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
