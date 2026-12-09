import type { LucideIcon } from "lucide-react";
import {
  Stethoscope,
  ToothbrushSparkles,
  Sun,
  Anchor,
  Activity,
  Braces,
  Gem,
  Baby,
  Syringe,
  Crown,
  ShieldCheck,
  Microscope,
  HeartHandshake,
  Award,
  Clock3,
  Sparkles,
} from "lucide-react";

import heroClinic from "@/assets/images/hero-clinic.jpg";
import receptionLuxury from "@/assets/images/reception-luxury.jpg";
import treatmentSuite from "@/assets/images/treatment-suite.jpg";
import careConsultation from "@/assets/images/care-consultation.jpg";
import drAmelia from "@/assets/images/dr-amelia-hart.jpg";
import drJulian from "@/assets/images/dr-julian-reyes.jpg";
import drSofia from "@/assets/images/dr-sofia-marchetti.jpg";
import drDaniel from "@/assets/images/dr-daniel-okafor.jpg";
import drEmily from "@/assets/images/dr-emily-zhang.jpg";
import drMarcus from "@/assets/images/dr-marcus-webb.jpg";

/* Re-export local brand imagery for pages/components */
export const brandImages = {
  heroClinic,
  receptionLuxury,
  treatmentSuite,
  careConsultation,
};

const px = (id: number, ext: "jpeg" | "png" = "jpeg", w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&fit=crop&h=760&w=${w}`;

/* ==========================================================================
   SERVICES
   ========================================================================== */
export type ServiceCategory = "General" | "Cosmetic" | "Restorative" | "Specialist";

export interface ServiceFaq {
  q: string;
  a: string;
}
export interface ServiceStep {
  title: string;
  text: string;
}
export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  category: ServiceCategory;
  duration: string;
  priceFrom: string;
  features: string[];
  process: ServiceStep[];
  faqs: ServiceFaq[];
}

const standardProcess: ServiceStep[] = [
  { title: "Consultation", text: "We listen to your goals, review your dental history and answer every question." },
  { title: "Examination", text: "Advanced digital imaging and a thorough clinical assessment give us the full picture." },
  { title: "Personalised plan", text: "You receive a clear treatment plan with transparent pricing and timing — no surprises." },
  { title: "Gentle treatment", text: "Relax in our spa-like suites while our specialists deliver meticulous, comfortable care." },
  { title: "Aftercare & review", text: "We check your result, arrange follow-ups and support you with dedicated aftercare." },
];

export const services: Service[] = [
  {
    slug: "general-dentistry",
    title: "General Dentistry",
    short: "Complete examinations, diagnosis and everyday care that keep your whole mouth healthy for life.",
    description:
      "Our general dentistry service is the foundation of Pearl Dental Studio. From routine check-ups and hygiene to fillings and preventive care, we combine meticulous clinical standards with unhurried appointments. Every visit includes digital imaging, gum-health assessment and a personalised prevention plan designed around you.",
    icon: Stethoscope,
    image: px(6627563),
    category: "General",
    duration: "30–60 min",
    priceFrom: "£65",
    features: [
      "Comprehensive oral-health examination",
      "Digital X-rays & intra-oral scans",
      "Gum-disease (periodontal) screening",
      "Oral-cancer screening at every check-up",
      "Tooth-coloured composite fillings",
      "Personalised home-care & prevention plan",
    ],
    process: standardProcess,
    faqs: [
      { q: "How often should I have a dental check-up?", a: "Most adults benefit from a check-up and hygiene visit every six months. Your dentist may recommend a shorter interval if you have active gum disease, implants or a history of decay." },
      { q: "Do you accept new patients?", a: "Yes — Pearl Dental Studio is currently welcoming new private patients, including families and nervous visitors." },
      { q: "Are your fillings metal-free?", a: "Yes. We use high-quality tooth-coloured composite and ceramic materials for natural-looking, mercury-free restorations." },
    ],
  },
  {
    slug: "teeth-cleaning-scaling",
    title: "Teeth Cleaning & Scaling",
    short: "Gentle professional hygiene therapy that removes plaque, tartar and surface stains for fresher breath and healthier gums.",
    description:
      "Our dental hygienists use ultrasonic scaling and hand instrumentation to remove hardened tartar and staining that brushing alone cannot reach. Finished with a polish and tailored oral-hygiene coaching, your teeth will feel silky smooth and your gums visibly healthier. Air-flow stain removal is available for coffee, tea and wine stains.",
    icon: ToothbrushSparkles,
    image: px(3945608),
    category: "General",
    duration: "45–60 min",
    priceFrom: "£79",
    features: [
      "Ultrasonic & hand scaling above and below the gumline",
      "Air-flow stain removal for coffee, tea & wine",
      "Professional polish and fluoride treatment",
      "Gum-health charting and hygiene coaching",
      "Fresh-breath and plaque-control advice",
    ],
    process: standardProcess,
    faqs: [
      { q: "Does scaling hurt?", a: "Most patients feel only gentle vibration and mild pressure. We use warm water, advanced ultrasonic tips and topical numbing gel if your gums are sensitive." },
      { q: "How long does a clean take?", a: "A standard hygiene appointment takes around 45 minutes; a deep clean (periodontal scaling) may be split over two visits." },
    ],
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    short: "Dentist-supervised whitening that brightens your smile by up to 8 shades safely — in-clinic or with bespoke home trays.",
    description:
      "We offer GDC-regulated, dentist-prescribed whitening using professional-grade gels that are not available online or in beauty salons. Choose our express in-studio treatment for immediate results before a big occasion, or custom-made home trays for gradual, natural brightening. Every treatment begins with a shade assessment and gum-protection protocol for complete safety.",
    icon: Sun,
    image: px(16212691, "png"),
    category: "Cosmetic",
    duration: "60–90 min",
    priceFrom: "£395",
    features: [
      "Up to 8 shades lighter in one in-clinic session",
      "Custom-fitted home whitening trays",
      "Dentist-prescribed, enamel-safe gels",
      "Gum protection & sensitivity management",
      "Pre-treatment shade mapping and aftercare kit",
    ],
    process: standardProcess,
    faqs: [
      { q: "Is teeth whitening safe?", a: "Yes, when prescribed and supervised by a qualified dentist. We assess your enamel and gums first and provide desensitising care to keep treatment comfortable." },
      { q: "How long do results last?", a: "Results typically last 1–3 years depending on diet and habits. Top-up gels and occasional hygiene visits help maintain your brightness." },
      { q: "Will whitening work on crowns or veneers?", a: "Whitening lightens natural tooth enamel only. We can advise on replacing or polishing restorations so your whole smile matches." },
    ],
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    short: "Permanent, natural-looking replacement teeth secured with titanium implants — the gold standard for missing or failing teeth.",
    description:
      "Led by our implantologist Dr Amelia Hart, our implant service restores everything from a single tooth to a full arch. We plan every case in 3D with CBCT imaging and guided surgery for precision and faster healing. Your new crown or bridge is digitally designed and hand-finished in ceramic so it looks, feels and functions like a natural tooth.",
    icon: Anchor,
    image: px(6502305),
    category: "Restorative",
    duration: "3–6 months",
    priceFrom: "£2,400",
    features: [
      "Single-tooth implants, bridges & All-on-4® full arches",
      "Free 3D CBCT treatment planning",
      "Guided, minimally invasive implant surgery",
      "Premium titanium & zirconia implant systems",
      "Lifetime aftercare and implant guarantee",
      "0% finance options available",
    ],
    process: standardProcess,
    faqs: [
      { q: "Are dental implants painful?", a: "Implant placement is carried out under profound local anaesthesia, so you should feel no pain during the procedure. Most patients report less discomfort than an extraction, and sedation is available for nervous patients." },
      { q: "How long do implants last?", a: "With good oral hygiene and regular maintenance, implants can last 25 years or more; the ceramic crown typically lasts 10–15 years before refresh." },
      { q: "Am I suitable for implants?", a: "Most healthy adults are. A CBCT scan lets us assess bone volume; bone grafting or sinus lifts can make implant treatment possible even where bone has reduced." },
    ],
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    short: "Pain-free endodontic therapy using surgical microscopes to save infected teeth and relieve toothache quickly.",
    description:
      "When the nerve of a tooth becomes infected, root-canal treatment can save the tooth and remove pain. Our endodontist uses high-magnification dental microscopes, rotary nickel-titanium files and warm lateral condensation techniques for exceptionally clean, predictable results — often completed in a single comfortable visit.",
    icon: Activity,
    image: px(3946832),
    category: "Specialist",
    duration: "60–90 min",
    priceFrom: "£450",
    features: [
      "Microscope-assisted endodontics",
      "Modern rotary shaping & 3D obturation",
      "Absolute isolation with rubber dam",
      "Same-day emergency pain appointments",
      "Post-treatment crown protection plan",
    ],
    process: standardProcess,
    faqs: [
      { q: "Does a root canal hurt?", a: "Modern root-canal treatment is no more uncomfortable than having a filling. We thoroughly numb the tooth and can offer sedation if you are anxious." },
      { q: "Do I need a crown afterwards?", a: "Back teeth usually benefit from a protective crown after root-canal treatment to prevent fracture; we will discuss this during your plan." },
    ],
  },
  {
    slug: "braces-orthodontics",
    title: "Braces & Orthodontics",
    short: "Traditional braces, discreet ceramic brackets and clear aligners including Invisalign® for beautifully aligned smiles at any age.",
    description:
      "Our orthodontist Dr Julian Reyes designs treatment around your lifestyle. From nearly invisible clear aligners to fast cosmetic braces and full fixed appliances, we use digital 3D scans to show you a preview of your result before treatment begins. Evening and weekend adjustment appointments keep your life uninterrupted.",
    icon: Braces,
    image: px(19147369),
    category: "Specialist",
    duration: "6–24 months",
    priceFrom: "£2,800",
    features: [
      "Invisalign® Platinum Provider — clear aligners",
      "Ceramic & self-ligating fixed braces",
      "Free 3D smile simulation before you start",
      "Early orthodontic assessment for children",
      "Retainers and long-term alignment guarantee",
      "Interest-free payment plans",
    ],
    process: standardProcess,
    faqs: [
      { q: "Am I too old for braces?", a: "Absolutely not. Around one in three orthodontic patients is an adult, and discreet options like clear aligners make treatment easy to fit around work and social life." },
      { q: "How often are appointments?", a: "Aligner reviews are typically every 8–10 weeks; fixed-brace adjustments are every 6–8 weeks. Many visits can be scheduled before or after work." },
    ],
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    short: "Porcelain veneers, composite bonding and complete smile makeovers sculpted to your face, personality and goals.",
    description:
      "Cosmetic dentistry at Pearl Dental Studio is artistry backed by science. Dr Sofia Marchetti combines facial proportions, lip dynamics and digital smile design to create results that look naturally yours. Services include ultra-thin porcelain veneers, same-day composite bonding, gum contouring and full smile makeovers, with a mock-up you can try before we commit.",
    icon: Gem,
    image: px(6627571),
    category: "Cosmetic",
    duration: "1–3 visits",
    priceFrom: "£550",
    features: [
      "Bespoke porcelain veneers & laminate design",
      "Composite edge bonding in a single visit",
      "Digital Smile Design & trial smile mock-up",
      "Gum contouring & gummy-smile correction",
      "Full smile makeovers combining whitening & alignment",
    ],
    process: standardProcess,
    faqs: [
      { q: "Will veneers look fake?", a: "Not at Pearl. We hand-layer ceramics and customise translucency, shape and shade to match your face and existing teeth — our goal is that nobody can tell except you." },
      { q: "Can I preview my new smile first?", a: "Yes. We create a digital design and a physical trial mock-up so you can see and approve your future smile before any permanent work." },
    ],
  },
  {
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    short: "Gentle, playful dental care for children that prevents cavities and builds confident visits for life.",
    description:
      "Dr Emily Zhang and our family team make dentistry fun, calm and fear-free. Our children's suite features ceiling screens, a prize box and a 'tell-show-do' approach that helps little patients feel in control. From first-tooth checks and fluoride programmes to fissure sealants and early orthodontic monitoring, we protect young smiles at every stage.",
    icon: Baby,
    image: px(19775904),
    category: "Specialist",
    duration: "30–45 min",
    priceFrom: "£55",
    features: [
      "Child-friendly 'tell-show-do' appointments",
      "NHS-style & private prevention programmes",
      "Fluoride varnish & fissure sealants",
      "Early orthodontic & habit assessment",
      "Dental-anxiety and special-needs experience",
      "Free parent and toddler oral-hygiene sessions",
    ],
    process: standardProcess,
    faqs: [
      { q: "When should my child first visit the dentist?", a: "We recommend a first 'happy visit' by age one or when the first teeth appear. Early, positive visits prevent dental anxiety later in life." },
      { q: "What if my child is nervous?", a: "We never rush. We use play, distraction screens and gradual desensitisation, and parents are welcome in the surgery throughout the visit." },
    ],
  },
  {
    slug: "tooth-extraction",
    title: "Tooth Extraction",
    short: "Safe, comfortable removal of damaged or wisdom teeth with modern anaesthesia, gentle technique and rapid recovery support.",
    description:
      "When a tooth cannot be saved, our surgeons perform extractions — including impacted wisdom teeth — with minimally invasive techniques and advanced numbing. We provide clear written aftercare, complimentary review and direct access to our emergency line, so you are supported from the moment you arrive to full recovery.",
    icon: Syringe,
    image: px(16903641),
    category: "General",
    duration: "20–45 min",
    priceFrom: "£120",
    features: [
      "Simple & surgical wisdom-tooth removal",
      "Profound numbing & optional conscious sedation",
      "Minimally invasive, bone-preserving technique",
      "Same-day emergency extraction slots",
      "Complimentary post-op review and aftercare kit",
      "Tooth-replacement planning with implants or bridges",
    ],
    process: standardProcess,
    faqs: [
      { q: "How long is recovery after a wisdom-tooth extraction?", a: "Most people return to normal activities within 2–3 days; complete gum healing takes a few weeks. We provide pain-relief plans and a 24/7 aftercare number." },
      { q: "Can I be sedated?", a: "Yes, we offer intravenous conscious sedation for anxious patients or complex surgical extractions, delivered by a qualified sedation team." },
    ],
  },
  {
    slug: "dental-crowns-bridges",
    title: "Dental Crowns & Bridges",
    short: "Bespoke ceramic crowns and bridges, digitally designed and shade-matched to restore the strength, shape and beauty of your smile.",
    description:
      "Our prosthodontist Dr Marcus Webb and in-house ceramists create restorations that are indistinguishable from natural teeth. Using digital impressions and CAD/CAM design — including same-day CEREC crowns — we rebuild broken, worn or missing teeth with precision fit and lifelike translucency. Every crown is trial-checked for bite, contour and colour before final fitting.",
    icon: Crown,
    image: px(6627606),
    category: "Restorative",
    duration: "1–2 visits",
    priceFrom: "£650",
    features: [
      "All-ceramic & zirconia crowns — no dark metal edges",
      "Same-day CEREC crowns available",
      "Adhesive bridges & conventional bridges",
      "Digital bite and smile design",
      "Shade matching under studio lighting",
      "10-year craftsmanship warranty",
    ],
    process: standardProcess,
    faqs: [
      { q: "What is the difference between a crown and a bridge?", a: "A crown caps a single damaged tooth; a bridge replaces one or more missing teeth by anchoring to neighbouring teeth or implants." },
      { q: "How long do crowns last?", a: "High-quality ceramic crowns typically last 10–15 years or longer with good hygiene, night-guard use (if you grind) and regular reviews." },
    ],
  },
];

/* ==========================================================================
   DOCTORS
   ========================================================================== */
export interface Doctor {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  specialty: string;
  experienceYears: number;
  image: string;
  bio: string;
  tags: string[];
  gdc?: string;
}

export const doctors: Doctor[] = [
  {
    id: "amelia-hart",
    name: "Dr Amelia Hart",
    role: "Principal Dentist & Implantologist",
    qualifications: "BDS (King's College London), MSc Implant Dentistry (UCL)",
    specialty: "Dental Implants & Full-Mouth Rehabilitation",
    experienceYears: 16,
    image: drAmelia,
    gdc: "GDC No. 258412",
    bio: "Amelia founded Pearl Dental Studio in 2009 with a simple belief: exceptional dentistry should feel deeply personal. She has placed more than 3,000 implants, lectures on digital implant workflows and leads our clinical governance. Away from the clinic she is a keen open-water swimmer and mentors women in dentistry.",
    tags: ["Dental Implants", "All-on-4®", "Smile Rehabilitation"],
  },
  {
    id: "julian-reyes",
    name: "Dr Julian Reyes",
    role: "Lead Orthodontist",
    qualifications: "DDS, MOrth RCS (Edinburgh), Invisalign® Diamond Provider",
    specialty: "Braces, Clear Aligners & Adult Orthodontics",
    experienceYears: 12,
    image: drJulian,
    gdc: "GDC No. 271904",
    bio: "Julian combines an engineer's precision with an artist's eye for facial balance. A Diamond Invisalign provider, he has completed over 1,800 aligner and fixed-appliance cases, and is known for making orthodontic treatment calm, clear and even enjoyable for nervous adults and teens alike.",
    tags: ["Invisalign®", "Ceramic Braces", "Smile Design"],
  },
  {
    id: "sofia-marchetti",
    name: "Dr Sofia Marchetti",
    role: "Cosmetic & Aesthetic Dentist",
    qualifications: "DDS (University of Milan), MSc Aesthetic Dentistry (KCL)",
    specialty: "Porcelain Veneers, Whitening & Smile Makeovers",
    experienceYears: 10,
    image: drSofia,
    gdc: "GDC No. 284551",
    bio: "Trained in Milan and London's Harley Street district, Sofia has a passion for natural-looking aesthetic dentistry. She designs each smile using digital mock-ups and facial analysis, and personally shades every veneer with our master ceramists. Her patients describe her as meticulous, warm and refreshingly honest.",
    tags: ["Veneers", "Whitening", "Composite Bonding"],
  },
  {
    id: "daniel-okafor",
    name: "Dr Daniel Okafor",
    role: "Endodontist & General Dentist",
    qualifications: "BDS, MFDS RCS (England), PGCert Endodontics",
    specialty: "Root-Canal Therapy & Dental Pain Management",
    experienceYears: 14,
    image: drDaniel,
    gdc: "GDC No. 246730",
    bio: "Daniel is the dentist other dentists call for difficult root canals. Working under high-power microscopes, he rescues teeth previously deemed hopeless and has a reputation for pain-free treatment. He also leads our emergency dental service, believing no patient in pain should ever be turned away.",
    tags: ["Root Canals", "Microscope Dentistry", "Emergencies"],
  },
  {
    id: "emily-zhang",
    name: "Dr Emily Zhang",
    role: "Pediatric & Family Dentist",
    qualifications: "BChD (Leeds), Diploma in Paediatric Dentistry (RCS)",
    specialty: "Children's Dentistry & Anxiety-Free Care",
    experienceYears: 8,
    image: drEmily,
    gdc: "GDC No. 290117",
    bio: "Emily specialises in turning anxious children into confident young patients. Her playful 'tell-show-do' technique, ceiling cinema and sticker diplomacy have earned her a five-star reputation among Mayfair families. She also runs our popular free toddler oral-health mornings for parents and carers.",
    tags: ["Children's Dentistry", "Prevention", "Special Needs"],
  },
  {
    id: "marcus-webb",
    name: "Dr Marcus Webb",
    role: "Consultant Prosthodontist",
    qualifications: "BDS (Bristol), MClinDent Prosthodontics (UCL)",
    specialty: "Crowns, Bridges, Dentures & Bite Rehabilitation",
    experienceYears: 20,
    image: drMarcus,
    gdc: "GDC No. 198345",
    bio: "With two decades in complex restorative dentistry, Marcus oversees our in-house ceramic studio and full-mouth rehabilitation cases. He is a Visiting Clinical Tutor at UCL Eastman and is renowned for restorations that combine flawless function with indistinguishable natural aesthetics.",
    tags: ["Crowns & Bridges", "Ceramic Design", "Full-Mouth Rehab"],
  },
];

/* ==========================================================================
   TESTIMONIALS
   ========================================================================== */
export interface Testimonial {
  name: string;
  meta: string;
  rating: number;
  text: string;
  treatment: string;
  initials: string;
  accent: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Eleanor Whitmore",
    meta: "Mayfair, London · Patient since 2016",
    rating: 5,
    text: "From the moment you step inside it feels like a five-star hotel rather than a dentist. Dr Hart transformed my smile with two implants and the whole process was completely painless. I cannot recommend Pearl highly enough.",
    treatment: "Dental Implants",
    initials: "EW",
    accent: "from-navy-700 to-navy-900",
  },
  {
    name: "James Aldridge",
    meta: "Chelsea, London · Verified patient",
    rating: 5,
    text: "I had avoided dentists for fifteen years through anxiety. The team never once made me feel judged. Dr Okafor talked me through every step, the sedation was seamless and I finally have healthy teeth again. Life-changing.",
    treatment: "Root Canal & Fillings",
    initials: "JA",
    accent: "from-turquoise-500 to-turquoise-700",
  },
  {
    name: "Priya Sharma",
    meta: "Kensington, London · Orthodontic patient",
    rating: 5,
    text: "My Invisalign results exceeded the 3D preview. Dr Reyes is a perfectionist in the best possible way, and the concierge reminders meant I never missed an aligner change. The studio itself is stunning and always spotless.",
    treatment: "Invisalign®",
    initials: "PS",
    accent: "from-navy-800 to-turquoise-800",
  },
  {
    name: "Sophie Laurent",
    meta: "Westminster, London · Cosmetic patient",
    rating: 5,
    text: "Dr Marchetti designed ten porcelain veneers and the result is so natural that friends simply say I look rested. The trial smile meant I knew exactly what I was signing up for. True artistry and total professionalism.",
    treatment: "Porcelain Veneers",
    initials: "SL",
    accent: "from-turquoise-600 to-navy-800",
  },
  {
    name: "Daniel & Maya Chen",
    meta: "Hampstead, London · Family patients",
    rating: 5,
    text: "Our two children actually ask when their next dentist visit is. Dr Zhang is magical with kids and the waiting room has a proper play corner. As parents, the transparent pricing and WhatsApp reminders make everything easy.",
    treatment: "Pediatric Dentistry",
    initials: "DC",
    accent: "from-navy-600 to-turquoise-600",
  },
  {
    name: "Robert Kingsley",
    meta: "Marylebone, London · Crown patient",
    rating: 5,
    text: "A same-day CEREC crown saved me before a work trip — digitally designed, fitted and finished in one visit. The technology here is years ahead of any practice I have used. Worth every penny.",
    treatment: "CEREC Crown",
    initials: "RK",
    accent: "from-turquoise-700 to-navy-900",
  },
];

/* ==========================================================================
   GALLERY
   ========================================================================== */
export type GalleryCategory = "Interiors" | "Reception" | "Treatment" | "Technology";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  ratio?: "wide" | "tall" | "square";
}

export const galleryImages: GalleryImage[] = [
  {
    id: "g-hero-suite",
    src: heroClinic,
    alt: "Bright luxury dental treatment suite with navy chair and floor-to-ceiling windows",
    caption: "Flagship treatment suite with panoramic daylight",
    category: "Treatment",
    ratio: "wide",
  },
  {
    id: "g-reception-luxury",
    src: receptionLuxury,
    alt: "Elegant Pearl Dental Studio reception lounge with navy feature wall",
    caption: "Our Mayfair reception & patient lounge",
    category: "Reception",
    ratio: "tall",
  },
  {
    id: "g-care",
    src: careConsultation,
    alt: "Dentist consulting a smiling patient in a modern clinic",
    caption: "Unhurried consultations in a calm setting",
    category: "Treatment",
  },
  {
    id: "g-treatment-suite",
    src: treatmentSuite,
    alt: "State-of-the-art treatment room with dental microscope and monitors",
    caption: "Digital treatment room with integrated imaging",
    category: "Treatment",
    ratio: "tall",
  },
  {
    id: "g-reception-1",
    src: px(38055773),
    alt: "Clean modern dental office reception with staff at the desk",
    caption: "Welcome desk at Pearl Dental Studio",
    category: "Reception",
  },
  {
    id: "g-reception-2",
    src: px(6812434),
    alt: "Smiling receptionist in a modern dental clinic lobby",
    caption: "Our concierge team at your service",
    category: "Reception",
  },
  {
    id: "g-reception-3",
    src: px(6812429),
    alt: "Dentist consulting a patient at the modern clinic reception",
    caption: "Personalised front-desk concierge care",
    category: "Reception",
  },
  {
    id: "g-treatment-1",
    src: px(3945608),
    alt: "Dentist using professional instruments to examine a patient's teeth",
    caption: "Meticulous examination with precision instruments",
    category: "Treatment",
  },
  {
    id: "g-treatment-2",
    src: px(8413334),
    alt: "Female dentist performing a gentle examination on a patient",
    caption: "Gentle care for patients of every age",
    category: "Treatment",
  },
  {
    id: "g-treatment-3",
    src: px(4971512),
    alt: "Dentist treating a patient in a modern dental clinic",
    caption: "Modern restorative treatment in progress",
    category: "Treatment",
  },
  {
    id: "g-treatment-4",
    src: px(6627416),
    alt: "Dentist in mask diagnosing a patient under the dental light",
    caption: "Focused clinical excellence",
    category: "Treatment",
  },
  {
    id: "g-treatment-child",
    src: px(19775904),
    alt: "Young child receiving gentle dental treatment",
    caption: "Fear-free pediatric dentistry",
    category: "Treatment",
  },
  {
    id: "g-tech-1",
    src: px(4971555),
    alt: "Dentist using a dental operating microscope for precise treatment",
    caption: "Zeiss® dental operating microscope",
    category: "Technology",
  },
  {
    id: "g-tech-2",
    src: px(4687360),
    alt: "Dentist using modern microscope and digital equipment",
    caption: "Magnified, minimally invasive treatment",
    category: "Technology",
  },
  {
    id: "g-tech-3",
    src: px(9951403),
    alt: "Two dentists reviewing dental X-rays on a large computer screen",
    caption: "Digital X-ray & 3D scan review",
    category: "Technology",
  },
  {
    id: "g-tech-4",
    src: px(9951392),
    alt: "Dental team reviewing a 3D tooth model on screen",
    caption: "CBCT 3D treatment planning",
    category: "Technology",
  },
  {
    id: "g-tech-5",
    src: px(9951393),
    alt: "Technician operating sterilisation machinery in the clinic lab",
    caption: "Hospital-grade Class B sterilisation centre",
    category: "Technology",
  },
  {
    id: "g-tech-6",
    src: px(6502305),
    alt: "Detailed dental implant model showing titanium structure",
    caption: "Premium implant systems & surgical guides",
    category: "Technology",
  },
];

/* ==========================================================================
   MARKETING CONTENT
   ========================================================================== */
export interface WhyItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const whyChooseUs: WhyItem[] = [
  {
    icon: ShieldCheck,
    title: "Specialist-led, fully regulated",
    text: "Every clinician is GDC-registered, insured and completing continuous advanced training.",
  },
  {
    icon: Microscope,
    title: "Digital-first technology",
    text: "3D CBCT imaging, intra-oral scanners, surgical microscopes and same-day CEREC crowns.",
  },
  {
    icon: HeartHandshake,
    title: "Gentle, pain-free philosophy",
    text: "Profound numbing, sedation options and a calm, judgement-free team for nervous patients.",
  },
  {
    icon: Award,
    title: "Rated 4.9 out of 5",
    text: "Hundreds of verified five-star reviews from patients across London and beyond.",
  },
  {
    icon: Clock3,
    title: "Extended & emergency hours",
    text: "Late evenings until 8pm, Saturday appointments and a 24/7 emergency advice line.",
  },
  {
    icon: Sparkles,
    title: "Five-star comfort",
    text: "Noise-cancelling headphones, warm blankets, artisan refreshments and valet parking.",
  },
];

export interface ValueItem {
  title: string;
  text: string;
}

export const missionVision = {
  mission:
    "To deliver the same standard of dentistry we would choose for our own families — combining clinical excellence, honest advice and genuinely warm care in a studio designed around your comfort.",
  vision:
    "To be London's most trusted dental studio, where advanced technology and timeless hospitality come together to make every patient proud of their smile.",
};

export const coreValues: ValueItem[] = [
  { title: "Clinical Excellence", text: "We never stop learning and invest continuously in training, materials and technology." },
  { title: "Radical Honesty", text: "We recommend only treatment you truly need, with transparent pricing agreed in advance." },
  { title: "Compassion First", text: "Dental anxiety is real. We listen, move at your pace and make comfort non-negotiable." },
  { title: "Beautiful Craft", text: "Dentistry is our craft and your smile is our signature — precise, natural and made to last." },
];

export const careApproach: ServiceStep[] = [
  { title: "Listen & understand", text: "Your visit begins with a relaxed conversation about your goals, concerns and history." },
  { title: "Examine & explain", text: "We use digital scans and imaging to see the full picture, then explain everything in plain language." },
  { title: "Plan & personalise", text: "Receive a clear, itemised treatment plan with options, timelines and 0% finance where available." },
  { title: "Treat with precision", text: "Specialist clinicians, microscope-led techniques and comfort concierges make treatment calm and exact." },
  { title: "Review & protect", text: "We follow up after every procedure and build a lifelong prevention plan around you." },
];

export const technology: { name: string; text: string }[] = [
  { name: "CBCT 3D Imaging", text: "Low-radiation cone-beam scans for implant, root-canal and wisdom-tooth planning." },
  { name: "Intra-oral Digital Scanner", text: "No more messy impressions — a comfortable 3D scan in minutes." },
  { name: "Dental Operating Microscopes", text: "Up to 25× magnification for exceptionally precise root canals and restorations." },
  { name: "CEREC Same-Day Crowns", text: "Design, mill and place a ceramic crown in a single appointment." },
  { name: "Soft-Tissue & Whitening Lasers", text: "Minimally invasive gum treatments and accelerated whitening comfort." },
  { name: "Class B Sterilisation Centre", text: "Hospital-grade autoclave sterilisation with tracked instruments for total safety." },
];

export const facilities: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Private treatment suites", text: "Eight sound-insulated suites for complete privacy and calm.", icon: ShieldCheck },
  { title: "VIP comfort lounge", text: "Arrive early for artisan coffee, herbal teas and quiet workspaces.", icon: Sparkles },
  { title: "Children's dental club", text: "A supervised play corner and prize box that makes visits fun.", icon: Baby },
  { title: "Digital X-ray suite", text: "Up to 90% less radiation with instant high-resolution images.", icon: Microscope },
  { title: "Fully accessible", text: "Step-free access, lift, accessible restroom and wheelchair-friendly suites.", icon: HeartHandshake },
  { title: "Connected & convenient", text: "Free high-speed Wi-Fi, phone chargers, valet parking and bicycle storage.", icon: Clock3 },
];

export const generalFaqs: ServiceFaq[] = [
  {
    q: "Do I need to be a private patient to visit?",
    a: "Pearl Dental Studio is a private practice, which lets us invest in the best technology, longer appointments and specialist clinicians. We offer transparent pricing and 0% finance on larger treatments.",
  },
  {
    q: "How do I book an appointment?",
    a: "Tap 'Book Appointment' anywhere on the site to send us a prefilled WhatsApp message, call +44 20 7946 0123, or complete the contact form. Our concierge team confirms slots within working hours.",
  },
  {
    q: "What if I have a dental emergency?",
    a: "Existing patients can reach our 24/7 emergency line. New patients in pain are prioritised for same-day emergency assessments whenever clinically possible — call us and we will do our best to help.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes. We offer interest-free finance (subject to status) on implants, orthodontics and smile makeovers, as well as membership plans that spread routine care across affordable monthly payments.",
  },
  {
    q: "Is parking available?",
    a: "We offer complimentary valet parking at the entrance on Park Lane, plus secure bicycle storage. Marble Arch and Hyde Park Corner Underground stations are a five-minute walk away.",
  },
];

/* Home page preview selections */
export const homeFeaturedServiceSlugs = [
  "general-dentistry",
  "teeth-whitening",
  "dental-implants",
  "braces-orthodontics",
  "cosmetic-dentistry",
  "pediatric-dentistry",
];

export const homeDoctorIds = ["amelia-hart", "julian-reyes", "sofia-marchetti", "emily-zhang"];

export const homeGalleryIds = ["g-reception-luxury", "g-hero-suite", "g-care", "g-tech-1", "g-reception-1"];
