import { Link } from "react-router-dom";
import { Home, LayoutGrid, Phone, CalendarDays } from "lucide-react";
import Seo from "@/components/Seo";
import { LogoMark } from "@/components/Logo";
import { useBooking } from "@/components/BookingModal";
import { clinic } from "@/config/clinic";

export default function NotFound() {
  const { openBooking } = useBooking();

  return (
    <>
      <Seo title="Page Not Found" description="The page you are looking for could not be found at Pearl Dental Studio." />
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-gradient-to-b from-turquoise-50/70 via-white to-white">
        <div className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-turquoise-200/40 blur-[120px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-navy-200/40 blur-[120px]" aria-hidden="true" />
        <div className="dot-grid pointer-events-none absolute left-1/2 top-16 h-48 w-48 -translate-x-1/2 opacity-60" aria-hidden="true" />

        <div className="container-x relative py-20 text-center">
          <div className="animate-pop-in flex flex-col items-center">
            <LogoMark className="h-20 w-20 rounded-[1.75rem]" />
            <p className="mt-8 bg-gradient-to-br from-navy-900 to-turquoise-600 bg-clip-text font-display text-[6rem] font-bold leading-none text-transparent sm:text-[9rem]">
              404
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">This page is missing a tooth…</h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-navy-900/60">
              The page you are looking for may have been moved or never existed. Let's guide you back to a healthy smile.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link to="/" className="btn-primary px-8 py-4 text-base">
                <Home className="h-5 w-5" /> Back to Home
              </Link>
              <Link to="/services" className="btn-outline px-8 py-4 text-base">
                <LayoutGrid className="h-5 w-5" /> Our Services
              </Link>
              <button type="button" onClick={() => openBooking()} className="btn-navy px-8 py-4 text-base">
                <CalendarDays className="h-5 w-5" /> Book Appointment
              </button>
            </div>
            <a href={clinic.phoneHref} className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-turquoise-700 transition-colors hover:text-turquoise-800">
              <Phone className="h-4 w-4" /> Or call {clinic.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
