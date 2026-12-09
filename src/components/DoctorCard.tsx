import { Award, CalendarDays, BadgeCheck } from "lucide-react";
import type { Doctor } from "@/data/content";
import SmartImage from "./SmartImage";
import { Reveal } from "./Reveal";
import { useBooking } from "./BookingModal";
import { cn } from "@/utils/cn";

const doctorServiceMap: Record<string, string> = {
  "amelia-hart": "Dental Implants",
  "julian-reyes": "Braces & Orthodontics",
  "sofia-marchetti": "Cosmetic Dentistry",
  "daniel-okafor": "Root Canal Treatment",
  "emily-zhang": "Pediatric Dentistry",
  "marcus-webb": "Dental Crowns & Bridges",
};

export default function DoctorCard({ doctor, index = 0, detailed = false }: { doctor: Doctor; index?: number; detailed?: boolean }) {
  const { openBooking } = useBooking();

  return (
    <Reveal delay={(index % 3) * 90} className="h-full">
      <article className="card group flex h-full flex-col overflow-hidden transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_32px_70px_-24px_rgba(11,37,69,0.38)]">
        <div className="relative aspect-[4/4.2] overflow-hidden">
          <SmartImage
            src={doctor.image}
            alt={`Professional portrait of ${doctor.name}, ${doctor.role} at Pearl Dental Studio`}
            wrapperClassName="h-full w-full"
            className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/88 via-navy-950/[0.08] to-transparent" aria-hidden="true" />
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-xs font-extrabold text-navy-900 shadow-md backdrop-blur">
            <Award className="h-3.5 w-3.5 text-turquoise-600" /> {doctor.experienceYears} yrs
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <h3 className="text-[21px] font-extrabold tracking-tight">{doctor.name}</h3>
            <p className="mt-1 text-[13px] font-bold leading-snug text-turquoise-300">{doctor.role}</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="flex items-start gap-2 text-[12.5px] font-bold leading-relaxed text-navy-800/75">
            <BadgeCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-turquoise-600" />
            {doctor.qualifications}
          </p>
          <p className="mt-2.5 text-[13px] font-extrabold uppercase tracking-wide text-turquoise-700">{doctor.specialty}</p>
          <p className={cn("mt-3 flex-1 text-[14px] leading-relaxed text-navy-900/60", !detailed && "clamp-4")}>{doctor.bio}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {doctor.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openBooking({ doctor: doctor.name, service: doctorServiceMap[doctor.id] ?? "" })}
            className="btn-navy mt-6 w-full !py-3.5"
            aria-haspopup="dialog"
          >
            <CalendarDays className="h-4.5 w-4.5" />
            Book with {doctor.name.replace("Dr ", "").split(" ")[0]}
          </button>
        </div>
      </article>
    </Reveal>
  );
}
