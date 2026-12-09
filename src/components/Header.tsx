import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import {
  Home,
  Info,
  LayoutGrid,
  Users,
  Images,
  Phone,
  Menu,
  X,
  CalendarDays,
  ChevronRight,
  MapPin,
  Clock3,
  Mail,
} from "lucide-react";
import Logo from "./Logo";
import { useBooking } from "./BookingModal";
import { WhatsAppIcon, FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "./BrandIcons";
import { clinic, whatsappLink, getOpenStatus } from "@/config/clinic";
import { cn } from "@/utils/cn";

const navItems = [
  { label: "Home", to: "/", icon: Home, end: true },
  { label: "About", to: "/about", icon: Info, end: false },
  { label: "Services", to: "/services", icon: LayoutGrid, end: false },
  { label: "Doctors", to: "/doctors", icon: Users, end: false },
  { label: "Gallery", to: "/gallery", icon: Images, end: false },
  { label: "Contact", to: "/contact", icon: Phone, end: false },
];

const socialLinks = [
  { label: "Facebook", href: clinic.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: clinic.social.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: clinic.social.linkedin, Icon: LinkedInIcon },
  { label: "YouTube", href: clinic.social.youtube, Icon: YouTubeIcon },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { openBooking } = useBooking();
  const location = useLocation();
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const openStatus = getOpenStatus();

  /* Elevate header on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close drawer on route change */
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  /* Drawer: scroll lock, Escape, focus management */
  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => drawerCloseRef.current?.focus(), 120);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* ---------- Top utility bar ---------- */}
      <div className="hidden bg-navy-950 text-white/75 lg:block">
          <div className="container-x flex h-10 items-center justify-between gap-4 text-[12.5px] font-semibold">
            <div className="flex min-w-0 items-center gap-6">
              <span className="inline-flex min-w-0 items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-turquoise-400" />
                <span className="truncate">{clinic.address}</span>
              </span>
              <span className="hidden shrink-0 items-center gap-2 2xl:inline-flex">
                <Clock3 className="h-3.5 w-3.5 shrink-0 text-turquoise-400" />
                <span>Mon–Fri 8:00–20:00 · Sat 9:00–18:00 · Sun 10:00–16:00</span>
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-5">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold",
                  openStatus.open ? "bg-turquoise-500/15 text-turquoise-300" : "bg-white/10 text-white/60",
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", openStatus.open ? "animate-pulse bg-turquoise-400" : "bg-white/40")} />
                {openStatus.label}
              </span>
              <a href={clinic.emailHref} className="hidden items-center gap-1.5 transition-colors hover:text-turquoise-300 xl:inline-flex">
                <Mail className="h-3.5 w-3.5 text-turquoise-400" /> {clinic.email}
              </a>
              <span className="hidden h-4 w-px bg-white/15 xl:block" aria-hidden="true" />
              <div className="hidden items-center gap-3 xl:flex">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pearl Dental Studio on ${label}`}
                    className="text-white/60 transition-all duration-200 hover:-translate-y-0.5 hover:text-turquoise-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
      </div>

      {/* ---------- Main navigation bar ---------- */}
      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-navy-900/[0.07] bg-white/88 shadow-[0_12px_40px_-16px_rgba(11,37,69,0.25)] backdrop-blur-xl"
            : "border-transparent bg-white/95 backdrop-blur-md",
        )}
      >
        <div className="container-x flex h-[70px] items-center justify-between gap-3 sm:h-[76px] xl:h-[84px]">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 2xl:gap-8 xl:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => cn("nav-link", isActive && "active")}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={clinic.phoneHref}
              className="group hidden items-center gap-2.5 rounded-full py-2 pl-2 pr-4 transition-colors lg:inline-flex"
              aria-label={`Call Pearl Dental Studio on ${clinic.phoneDisplay}`}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-turquoise-50 text-turquoise-600 ring-1 ring-turquoise-600/15 transition-all duration-300 group-hover:bg-turquoise-500 group-hover:text-white group-hover:shadow-glow">
                <Phone className="h-[18px] w-[18px]" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-navy-900/45">Call us</span>
                <span className="text-[14.5px] font-extrabold tracking-tight text-navy-900">{clinic.phoneDisplay}</span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => openBooking()}
              className="btn-primary hidden !px-6 !py-3 md:inline-flex"
              aria-haspopup="dialog"
            >
              <CalendarDays className="h-[18px] w-[18px]" />
              Book Appointment
            </button>

            {/* Hamburger (mobile / tablet) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-white shadow-soft transition-all duration-300 hover:bg-navy-800 active:scale-95 xl:hidden"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Mobile slide-in drawer ---------- */}
      {createPortal(
        <div className={cn("fixed inset-0 z-[90] xl:hidden", !drawerOpen && "pointer-events-none")} aria-hidden={!drawerOpen}>
          {/* Overlay */}
          <div
            className={cn(
              "absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300",
              drawerOpen ? "opacity-100" : "opacity-0",
            )}
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          {/* Panel */}
          <aside
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            className={cn(
              "absolute right-0 top-0 flex h-[100dvh] w-[88%] max-w-[390px] flex-col bg-white shadow-2xl transition-transform duration-[450ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
              drawerOpen ? "translate-x-0" : "translate-x-full",
            )}
          >
            <div className="flex items-center justify-between gap-3 border-b border-navy-900/[0.07] px-5 py-4">
              <Logo onClick={() => setDrawerOpen(false)} />
              <button
                ref={drawerCloseRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-50 text-navy-900 transition-all duration-300 hover:rotate-90 hover:bg-navy-900 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto overscroll-contain px-5 py-6" aria-label="Mobile navigation">
              <ul className="space-y-1.5">
                {navItems.map((item, index) => (
                  <li
                    key={item.to}
                    style={{ transitionDelay: drawerOpen ? `${120 + index * 55}ms` : "0ms" }}
                    className={cn(
                      "transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
                      drawerOpen ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0",
                    )}
                  >
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "group flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-extrabold tracking-tight transition-all duration-200",
                          isActive
                            ? "bg-gradient-to-r from-navy-800 to-navy-900 text-white shadow-soft"
                            : "text-navy-900 hover:bg-turquoise-50 hover:text-turquoise-700",
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-3.5">
                            <span
                              className={cn(
                                "grid h-10 w-10 place-items-center rounded-xl transition-colors",
                                isActive ? "bg-white/10 text-turquoise-300" : "bg-turquoise-50 text-turquoise-600 group-hover:bg-white",
                              )}
                            >
                              <item.icon className="h-5 w-5" />
                            </span>
                            {item.label}
                          </span>
                          <ChevronRight
                            className={cn(
                              "h-5 w-5 transition-transform duration-300 group-hover:translate-x-1",
                              isActive ? "text-turquoise-300" : "text-navy-900/30",
                            )}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-7 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openBooking();
                  }}
                  className="btn-primary w-full py-4 text-base"
                >
                  <CalendarDays className="h-5 w-5" /> Book Appointment
                </button>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full py-3.5"
                  onClick={() => setDrawerOpen(false)}
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp {clinic.whatsappDisplay}
                </a>
                <a href={clinic.phoneHref} className="btn-outline w-full py-3.5" onClick={() => setDrawerOpen(false)}>
                  <Phone className="h-4.5 w-4.5" /> Call {clinic.phoneDisplay}
                </a>
              </div>
            </nav>

            <div className="border-t border-navy-900/[0.07] bg-pearl px-5 py-4">
              <Link
                to="/contact"
                onClick={() => setDrawerOpen(false)}
                className="flex items-start gap-2.5 text-[13px] font-semibold leading-relaxed text-navy-900/60 transition-colors hover:text-navy-900"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turquoise-600" />
                {clinic.address}
              </Link>
              <div className="mt-3.5 flex items-center gap-2.5">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pearl Dental Studio on ${label}`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white text-navy-800 ring-1 ring-navy-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-navy-900 hover:text-white"
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>,
        document.body,
      )}
    </header>
  );
}
