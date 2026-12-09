import { useMemo, useState } from "react";
import { ZoomIn, Images as ImagesIcon, Camera } from "lucide-react";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import BeforeAfter from "@/components/BeforeAfter";
import CTASection from "@/components/CTASection";
import SmartImage from "@/components/SmartImage";
import { Reveal } from "@/components/Reveal";
import { useLightbox } from "@/components/Lightbox";
import { galleryImages, brandImages, type GalleryCategory } from "@/data/content";
import { cn } from "@/utils/cn";

const filters: ("All" | GalleryCategory)[] = ["All", "Interiors", "Reception", "Treatment", "Technology"];

const ratioClass: Record<NonNullable<(typeof galleryImages)[number]["ratio"]>, string> = {
  wide: "aspect-[16/10]",
  tall: "aspect-[3/4.1]",
  square: "aspect-square",
};

export default function Gallery() {
  const [filter, setFilter] = useState<"All" | GalleryCategory>("All");
  const { openLightbox } = useLightbox();

  const visibleImages = useMemo(
    () => (filter === "All" ? galleryImages : galleryImages.filter((image) => image.category === filter)),
    [filter],
  );

  return (
    <>
      <Seo
        title="Gallery"
        description="Browse photographs of Pearl Dental Studio in Mayfair, London — elegant reception and waiting areas, modern treatment rooms, advanced dental technology and before-and-after illustrative comparisons."
      />

      <PageHero
        breadcrumb="Gallery"
        title="Inside Pearl"
        highlight="Dental Studio"
        subtitle="Light-filled interiors, hospital-grade technology and thoughtful hospitality — take a visual tour of our Mayfair clinic."
        image={brandImages.receptionLuxury}
      />

      {/* Before & after */}
      <section className="section-pad !pb-10">
        <div className="container-x">
          <SectionHeading
            eyebrow="Smile Transformations"
            title={
              <>
                Before &amp; After <span className="italic text-turquoise-600">Comparison</span>
              </>
            }
            description="Drag the slider to compare our clearly labelled illustrative placeholders. Real patient transformation photography can be added here with consent."
          />
          <div className="mx-auto mt-12 max-w-4xl">
            <BeforeAfter />
          </div>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="section-pad !pt-14">
        <div className="container-x">
          <div className="flex flex-col items-center justify-between gap-7 lg:flex-row lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="Clinic Photography"
              title={
                <>
                  Explore Our <span className="italic text-turquoise-600">Spaces</span>
                </>
              }
              className="!max-w-xl"
            />
            <Reveal className="flex flex-wrap items-center gap-2">
              <div role="tablist" aria-label="Filter gallery by area" className="flex flex-wrap items-center gap-2">
                {filters.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={filter === item}
                    onClick={() => setFilter(item)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-extrabold transition-all duration-300",
                      filter === item
                        ? "bg-navy-900 text-white shadow-soft"
                        : "bg-white text-navy-800/70 ring-1 ring-navy-900/10 hover:bg-turquoise-50 hover:text-turquoise-700",
                    )}
                  >
                    {item === "All" && <ImagesIcon className="h-4 w-4" />}
                    {item}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <p className="mt-8 text-sm font-bold text-navy-900/50" aria-live="polite">
            Showing <span className="text-turquoise-700">{visibleImages.length}</span>{" "}
            {visibleImages.length === 1 ? "photograph" : "photographs"}
          </p>

          {visibleImages.length > 0 ? (
            <div className="mt-6 columns-1 gap-6 sm:columns-2 lg:columns-3">
              {visibleImages.map((image, index) => (
                <Reveal key={image.id} delay={(index % 3) * 90} className="mb-6 break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => openLightbox(visibleImages, index)}
                    className="group relative block w-full overflow-hidden rounded-[1.6rem] bg-navy-100 text-left shadow-card ring-1 ring-navy-900/[0.06] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-24px_rgba(11,37,69,0.45)] focus-visible:outline-none"
                    aria-label={`Open image in lightbox: ${image.caption}`}
                  >
                    <SmartImage
                      src={image.src}
                      alt={image.alt}
                      wrapperClassName={cn("w-full", image.ratio ? ratioClass[image.ratio] : "aspect-[4/3]")}
                      className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-95" aria-hidden="true" />
                    <span className="absolute right-4 top-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-white/92 text-navy-900 opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                    <span className="absolute left-4 top-4 rounded-full bg-navy-950/60 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-turquoise-300 backdrop-blur">
                      {image.category}
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-5">
                      <span className="block text-[14.5px] font-bold leading-snug text-white">{image.caption}</span>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/60 opacity-0 transition-all duration-500 group-hover:opacity-100">
                        <Camera className="h-3.5 w-3.5" /> Click to expand
                      </span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="card mt-6 p-16 text-center">
              <p className="text-lg font-bold text-navy-900">No photographs in this category yet.</p>
              <button type="button" onClick={() => setFilter("All")} className="btn-primary mt-6">
                View all photographs
              </button>
            </div>
          )}

          <Reveal className="mt-10 rounded-3xl border border-dashed border-navy-900/15 bg-white/60 p-6 text-center">
            <p className="text-[13px] font-medium leading-relaxed text-navy-900/55">
              <strong className="font-extrabold text-navy-900">Gallery note:</strong> interior, treatment and technology
              photographs are representative studio imagery; doctor portraits and before/after comparisons are
              illustrative placeholders ready to be replaced with your clinic's own licensed photography.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
