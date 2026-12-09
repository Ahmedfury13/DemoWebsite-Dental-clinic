import { Link } from "react-router-dom";
import { ArrowRight, Clock3 } from "lucide-react";
import type { Service } from "@/data/content";
import SmartImage from "./SmartImage";
import { Reveal } from "./Reveal";

export default function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = service.icon;
  return (
    <Reveal delay={(index % 3) * 90} className="h-full">
      <Link
        to={`/services/${service.slug}`}
        className="card group flex h-full flex-col overflow-hidden transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_32px_70px_-24px_rgba(11,37,69,0.38)]"
        aria-label={`Learn more about ${service.title}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <SmartImage
            src={service.image}
            alt={`${service.title} treatment at Pearl Dental Studio in London`}
            wrapperClassName="h-full w-full"
            className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/92 px-3 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-navy-900 shadow-sm backdrop-blur">
            {service.category}
          </span>
          <span
            className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-turquoise-500 text-white shadow-glow ring-4 ring-white/25 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
            aria-hidden="true"
          >
            <Icon className="h-6 w-6" />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="text-[19px] font-extrabold tracking-tight text-navy-900 transition-colors duration-300 group-hover:text-turquoise-700 sm:text-xl">
            {service.title}
          </h3>
          <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-navy-900/60">{service.short}</p>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-navy-900/[0.07] pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900/50">
              <Clock3 className="h-4 w-4 text-turquoise-600" /> {service.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-turquoise-700">
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
