import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import { WhatsAppIcon } from "./BrandIcons";
import { whatsappLink } from "@/config/clinic";
import { cn } from "@/utils/cn";

/** Reset scroll position on route change. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating WhatsApp booking button */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book an appointment on WhatsApp"
        className="group fixed bottom-5 right-5 z-[60] flex items-center gap-3"
      >
        <span className="pointer-events-none hidden translate-x-2 rounded-full bg-navy-900 px-4 py-2.5 text-sm font-bold text-white opacity-0 shadow-soft transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
          Book on WhatsApp
        </span>
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_16px_38px_-10px_rgba(37,211,102,0.75)] transition-transform duration-300 group-hover:scale-110">
          <span className="animate-pulse-ring absolute inset-0 rounded-full" aria-hidden="true" />
          <WhatsAppIcon className="relative h-7 w-7" />
        </span>
      </a>

      {/* Back to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll back to top"
        className={cn(
          "fixed bottom-5 left-5 z-[60] grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-white shadow-soft transition-all duration-300 hover:bg-turquoise-600",
          showBackToTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white">
      <button
        type="button"
        onClick={() => {
          const main = document.getElementById("main-content");
          main?.focus();
          window.scrollTo(0, 0);
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-navy-900 focus:px-6 focus:py-3.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-2xl"
      >
        Skip to main content
      </button>

      <ScrollToTop />
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
