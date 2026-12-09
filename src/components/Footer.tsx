import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock3, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { clinic, whatsappLink } from "@/config/clinic";
import { services } from "@/data/content";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, YouTubeIcon } from "./BrandIcons";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Services", to: "/services" },
  { label: "Our Doctors", to: "/doctors" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const socialLinks = [
  { label: "Facebook", href: clinic.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: clinic.social.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: clinic.social.linkedin, Icon: LinkedInIcon },
  { label: "YouTube", href: clinic.social.youtube, Icon: YouTubeIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      {/* decorative top glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-turquoise-500/15 blur-[120px]"
        aria-hidden="true"
      />
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-[0.15]" aria-hidden="true" />

      <div className="container-x relative">
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo tone="light-text" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              {clinic.description} We blend world-class clinical expertise with five-star hospitality in the heart of
              Mayfair, London.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pearl Dental Studio on ${label} (opens in a new tab)`}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.07] text-white/75 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-turquoise-500 hover:text-white hover:ring-turquoise-400"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp (opens in a new tab)"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.07] text-white/75 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-whatsapp hover:text-white hover:ring-whatsapp"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav className="lg:col-span-2" aria-label="Footer navigation">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.24em] text-turquoise-300">Explore</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-white/65 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-turquoise-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav className="lg:col-span-3" aria-label="Footer services">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.24em] text-turquoise-300">Treatments</h3>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-white/65 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-turquoise-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.24em] text-turquoise-300">Visit Us</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3 text-white/65">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-turquoise-400" />
                <a href={clinic.directionsUrl} target="_blank" rel="noopener noreferrer" className="leading-relaxed transition-colors hover:text-white">
                  {clinic.address}
                </a>
              </li>
              <li>
                <a href={clinic.phoneHref} className="flex items-center gap-3 font-bold text-white/80 transition-colors hover:text-turquoise-300">
                  <Phone className="h-5 w-5 shrink-0 text-turquoise-400" /> {clinic.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={clinic.emailHref} className="flex items-center gap-3 break-all font-semibold text-white/65 transition-colors hover:text-turquoise-300">
                  <Mail className="h-5 w-5 shrink-0 text-turquoise-400" /> {clinic.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/65">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-turquoise-400" />
                <div>
                  {clinic.hours.map((h) => (
                    <p key={h.days} className="leading-relaxed">
                      <span className="font-semibold text-white/80">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-medium text-white/45">
            © {year} {clinic.name}. All rights reserved. · {clinic.tagline}
          </p>
          <p className="text-xs font-medium text-white/35">
            Premium dental clinic concept · All content is illustrative and configurable in <span className="font-mono text-white/50">src/config/clinic.ts</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
