import { useMemo, useState } from "react";
import { Search, X, SearchX, Phone, CalendarDays } from "lucide-react";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { services, brandImages, type ServiceCategory } from "@/data/content";
import { useBooking } from "@/components/BookingModal";
import { clinic } from "@/config/clinic";

const categories: ("All" | ServiceCategory)[] = ["All", "General", "Cosmetic", "Restorative", "Specialist"];

export default function Services() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ServiceCategory>("All");
  const { openBooking } = useBooking();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory = category === "All" || service.category === category;
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.short.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q) ||
        service.features.some((f) => f.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const countFor = (cat: "All" | ServiceCategory) =>
    cat === "All" ? services.length : services.filter((s) => s.category === cat).length;

  return (
    <>
      <Seo
        title="Our Services"
        description="Explore all 10 dental treatments at Pearl Dental Studio: general dentistry, teeth cleaning, whitening, implants, root canals, braces, cosmetic and pediatric dentistry, extractions, crowns and bridges."
      />

      <PageHero
        breadcrumb="Services"
        title="World-Class Dental"
        highlight="Treatments"
        subtitle="Ten specialist services under one roof — delivered with transparent pricing, honest advice and gentle precision."
        image={brandImages.treatmentSuite}
      />

      {/* Filter bar */}
      <section className="sticky top-[70px] z-30 border-b border-navy-900/[0.07] bg-white/90 py-4 backdrop-blur-xl sm:top-[76px] lg:top-[116px] xl:top-[124px]">
        <div className="container-x flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter services by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-[13px] font-extrabold transition-all duration-300 ${
                  category === cat
                    ? "bg-navy-900 text-white shadow-soft"
                    : "bg-navy-50 text-navy-800/70 ring-1 ring-navy-900/[0.06] hover:bg-turquoise-50 hover:text-turquoise-700"
                }`}
              >
                {cat}
                <span
                  className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10.5px] font-extrabold ${
                    category === cat ? "bg-turquoise-400 text-navy-950" : "bg-white text-navy-900/50 ring-1 ring-navy-900/10"
                  }`}
                >
                  {countFor(cat)}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-900/35" />
            <label htmlFor="service-search" className="sr-only">
              Search treatments
            </label>
            <input
              id="service-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search treatments…"
              className="input !rounded-full py-3 pl-11 pr-11"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-navy-900/5 text-navy-900/50 transition hover:bg-navy-900 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-pad !pt-16">
        <div className="container-x">
          <p className="mb-8 text-sm font-bold text-navy-900/50" aria-live="polite">
            Showing <span className="text-turquoise-700">{filtered.length}</span> {filtered.length === 1 ? "treatment" : "treatments"}
            {category !== "All" && (
              <>
                {" "}in <span className="text-turquoise-700">{category}</span>
              </>
            )}
            {query && (
              <>
                {" "}matching “<span className="text-turquoise-700">{query.trim()}</span>”
              </>
            )}
          </p>

          {filtered.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((service, i) => (
                <ServiceCard key={service.slug} service={service} index={i} />
              ))}
            </div>
          ) : (
            <Reveal className="mx-auto max-w-lg">
              <div className="card flex flex-col items-center p-12 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-navy-50 text-navy-900/40">
                  <SearchX className="h-10 w-10" />
                </span>
                <h2 className="mt-6 text-2xl font-extrabold text-navy-900">No treatments found</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-navy-900/60">
                  We couldn't find a service matching your search. Try a different keyword or speak to our concierge — we
                  offer many more treatments in clinic.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setCategory("All");
                    }}
                    className="btn-outline"
                  >
                    <X className="h-4.5 w-4.5" /> Reset filters
                  </button>
                  <button type="button" onClick={() => openBooking()} className="btn-primary">
                    <CalendarDays className="h-4.5 w-4.5" /> Ask the concierge
                  </button>
                </div>
              </div>
            </Reveal>
          )}

          {/* Help banner */}
          <Reveal className="mt-16">
            <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-turquoise-600/15 bg-gradient-to-r from-turquoise-50 via-white to-navy-50 p-8 text-center sm:p-10 lg:flex-row lg:text-left">
              <div className="flex flex-col items-center gap-5 lg:flex-row">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-turquoise-500 text-white shadow-glow">
                  <Phone className="h-8 w-8" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">Not sure which treatment you need?</h2>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-navy-900/60">
                    Book a general consultation and our dentists will examine, explain and build a plan tailored to you —
                    with no obligation. Or call our friendly team now.
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <button type="button" onClick={() => openBooking()} className="btn-primary">
                  <CalendarDays className="h-4.5 w-4.5" /> Book consultation
                </button>
                <a href={clinic.phoneHref} className="btn-outline">
                  <Phone className="h-4.5 w-4.5" /> {clinic.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
