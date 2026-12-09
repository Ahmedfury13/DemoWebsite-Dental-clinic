import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";
import SmartImage from "./SmartImage";

interface PageHeroProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  breadcrumb: string;
  image: string;
}

export default function PageHero({ title, highlight, subtitle, breadcrumb, image }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div className="absolute inset-0" aria-hidden="true">
        <SmartImage src={image} alt="" eager wrapperClassName="h-full w-full" className="animate-kenburns opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/55" />
        <div className="dot-grid-light absolute inset-0 opacity-20" />
      </div>

      <div className="container-x relative py-20 sm:py-24 lg:py-28">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-white/55">
            <Link to="/" className="rounded transition-colors hover:text-turquoise-300">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-turquoise-300" aria-current="page">
              {breadcrumb}
            </span>
          </nav>
          <h1 className="mt-5 max-w-3xl font-display text-[2.6rem] font-semibold leading-[1.08] text-white sm:text-5xl lg:text-[3.9rem]">
            {title} {highlight && <span className="italic text-turquoise-300">{highlight}</span>}
          </h1>
          {subtitle && <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-lg">{subtitle}</p>}
        </Reveal>
      </div>

      {/* bottom fade into page background */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white/[0.04]" aria-hidden="true" />
    </section>
  );
}
