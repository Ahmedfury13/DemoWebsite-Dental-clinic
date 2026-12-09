import { useEffect } from "react";
import { clinic } from "@/config/clinic";

interface SeoProps {
  title: string;
  description?: string;
}

/** Sets the document title and meta description per page. */
export default function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title =
      title === "Home"
        ? `${clinic.name} — ${clinic.tagline} | Premium Dentist in ${clinic.area}`
        : `${title} | ${clinic.name}`;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
  }, [title, description]);

  return null;
}
