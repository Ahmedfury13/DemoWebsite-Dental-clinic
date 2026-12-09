/* ==========================================================================
   Pearl Dental Studio — Central Clinic Configuration
   Edit ALL business details here: name, phone, WhatsApp, email, address,
   map location and opening hours. The whole website reads from this file.
   ========================================================================== */

export const clinic = {
  name: "Pearl Dental Studio",
  shortName: "Pearl Dental",
  tagline: "Your Smile. Our Passion.",
  description:
    "A premium, modern dental studio in Mayfair, London — combining world-class dentistry, advanced technology and five-star comfort.",

  /* ---- Contact details (edit these to go live) ---- */
  phoneDisplay: "+44 20 7946 0123",
  phoneHref: "tel:+442079460123",

  // WhatsApp number in INTERNATIONAL format, digits only (no +, spaces or dashes)
  whatsappNumber: "447700900123",
  whatsappDisplay: "+44 7700 900 123",

  email: "hello@pearldentalstudio.com",
  emailHref: "mailto:hello@pearldentalstudio.com",

  /* ---- Location ---- */
  address: "42 Park Lane, Mayfair, London W1K 1PW, United Kingdom",
  addressLines: ["42 Park Lane, Mayfair", "London W1K 1PW", "United Kingdom"],
  area: "Mayfair, London",
  // Google Maps embed (keyless). Replace `q` with your real address or place_id.
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=42%20Park%20Lane%2C%20Mayfair%2C%20London%20W1K%201PW%2C%20United%20Kingdom&t=&z=15&ie=UTF8&iwloc=&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=42%20Park%20Lane%2C%20Mayfair%2C%20London%20W1K%201PW%2C%20United%20Kingdom",

  /* ---- Opening hours ---- */
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 8:00 PM", note: "Late appointments available" },
    { days: "Saturday", time: "9:00 AM – 6:00 PM", note: "" },
    { days: "Sunday", time: "10:00 AM – 4:00 PM", note: "Emergency only" },
  ] as { days: string; time: string; note?: string }[],

  emergencyNote: "24/7 emergency dental line for registered patients",

  /* ---- Social ---- */
  social: {
    facebook: "https://www.facebook.com/pearldentalstudio",
    instagram: "https://www.instagram.com/pearldentalstudio",
    linkedin: "https://www.linkedin.com/company/pearldentalstudio",
    youtube: "https://www.youtube.com/@pearldentalstudio",
  },

  /* ---- Reputation ---- */
  rating: 4.9,
  reviewCount: 486,
  patientsServed: 24000,
  yearsOfCare: 16,
  specialistDentists: 6,
  treatmentsCompleted: 52000,

  /* ---- Booking ---- */
  defaultBookingMessage:
    "Hello Pearl Dental Studio, I would like to book a dental appointment. Please let me know the available slots.",
} as const;

/** Build a WhatsApp click-to-chat link with a prefilled message. */
export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(message ?? clinic.defaultBookingMessage);
  return `https://wa.me/${clinic.whatsappNumber}?text=${text}`;
}

/** Build a mailto link with optional subject and body. */
export function emailLink(subject: string, body: string): string {
  return `${clinic.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Returns whether the clinic is currently open based on local browser time. */
export function getOpenStatus(now: Date = new Date()): { open: boolean; label: string } {
  const day = now.getDay(); // 0 Sun .. 6 Sat
  const minutes = now.getHours() * 60 + now.getMinutes();
  const ranges: Record<number, [number, number]> = {
    0: [10 * 60, 16 * 60],
    6: [9 * 60, 18 * 60],
  };
  const weekday: [number, number] = [8 * 60, 20 * 60];
  const [open, close] = ranges[day] ?? weekday;
  const isOpen = minutes >= open && minutes < close;
  return { open: isOpen, label: isOpen ? "Open now" : "Closed now" };
}
