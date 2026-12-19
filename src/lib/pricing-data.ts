export interface PricingPlan {
  id: string;
  n: string;
  name: string;
  tagline: string;
  originalPrice?: string;
  price: string;
  pricePrefix?: string;
  unit: string;
  saveBadge?: string;
  delivery: string;
  popular?: boolean;
  isCustom?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface ServiceCategoryPricing {
  id: "websites" | "meta-ads" | "logo-design" | "video" | "social-packages" | "social-management";
  label: string;
  eyebrow: string;
  heading: string;
  description: string;
  note?: string;
  plans: PricingPlan[];
}

export const CARE_ADDON_PRICE = "₹2,999/mo";

export const CARE_FEATURES = [
  "Monthly backups & uptime checks",
  "Text, image & banner updates",
  "Speed & security patches",
];

export const MEET_SLOTS = [
  "10:00 AM - 1:00 PM",
  "8:00 PM - 12:00 AM",
];

export const BUDGET_RANGES = [
  "Under ₹10,000",
  "₹10,000 - ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000+",
];

export const CUSTOM_SERVICE_OPTIONS = [
  "Logo Design (₹2,999+)",
  "Complete Brand Suite (₹10,999)",
  "Video Shoot & Edit (₹3,499+)",
  "Social Media Starter Pack",
  "Social Media Management (₹8,999+)",
  "Meta Ads (₹10,499+)",
  "Landing Page (₹4,999)",
  "Business Website (₹8,999)",
  "E-Commerce Website (₹14,999)",
];

export const WEBSITE_PLANS: PricingPlan[] = [
  {
    id: "landing",
    n: "01",
    name: "Landing Page",
    tagline: "Built for Meta ads, launches & local promos.",
    originalPrice: "₹7,999",
    price: "₹4,999",
    unit: "one-time",
    saveBadge: "Save 38%",
    delivery: "5-7 days delivery",
    ctaLabel: "Get Started",
    features: [
      "Single high-converting scrollable page",
      "Mobile-responsive custom design",
      "WhatsApp & lead-form integration",
      "Basic SEO & Google indexing setup",
      "Fast load speed optimization",
      "2 rounds of revisions",
    ],
  },
  {
    id: "business",
    n: "02",
    name: "Business Website",
    tagline: "For growing brands & service businesses.",
    originalPrice: "₹12,000",
    price: "₹8,999",
    unit: "one-time",
    saveBadge: "Save 25%",
    delivery: "10-14 days delivery",
    popular: true,
    ctaLabel: "Choose Business Plan",
    features: [
      "Up to 6 custom-designed pages",
      "Mobile, tablet & desktop responsive",
      "WhatsApp chat & enquiry forms",
      "On-page SEO & Meta Pixel ready",
      "Conversion copy layout & speed tuning",
      "3 rounds of revisions + 30-day support",
    ],
  },
  {
    id: "ecommerce",
    n: "03",
    name: "Custom / E-Commerce",
    tagline: "Online stores, bookings & custom builds.",
    originalPrice: "₹19,999",
    price: "₹14,999",
    unit: "one-time",
    saveBadge: "Save 25%",
    delivery: "3-4 weeks delivery",
    ctaLabel: "Request Custom Quote",
    features: [
      "Product catalog or CMS pages",
      "Razorpay / UPI payment integration",
      "Cart, checkout & order dashboard",
      "Admin panel to update content",
      "Analytics, Pixel & conversion tracking",
      "Priority support for 60 days",
    ],
  },
];

export const META_ADS_PLANS: PricingPlan[] = [
  {
    id: "ads-starter",
    n: "01",
    name: "Starter Meta Ads",
    tagline: "50% ad spend and 50% management. Data-driven campaigns.",
    price: "₹10,499",
    pricePrefix: "Starts from",
    unit: "total pack",
    delivery: "Data-driven setup",
    ctaLabel: "Start Meta Ads",
    features: [
      "50% Ad Budget & 50% Management Fee",
      "Data analysis & audience research",
      "Right audience targeting (no guesswork)",
      "Campaign setup & active monitoring",
      "WhatsApp / Lead Form integration",
    ],
  },
  {
    id: "ads-growth",
    n: "02",
    name: "Growth Meta Ads",
    tagline: "We don't do experiments. We reach the right audience with data analysis.",
    price: "₹14,999",
    pricePrefix: "Starts from",
    unit: "total pack",
    delivery: "Most chosen",
    popular: true,
    ctaLabel: "Scale With Data",
    features: [
      "50% Ad Budget & 50% Management Fee",
      "Deep data analysis & data-driven approach",
      "Facebook & Instagram lead/sales campaigns",
      "Ad creative strategy & retargeting",
      "Pixel tracking & optimisation reports",
    ],
  },
  {
    id: "ads-custom",
    n: "03",
    name: "Custom Quotes",
    tagline: "Online Video Meeting with Our Expert to discuss your business.",
    price: "Custom",
    pricePrefix: "Tailored to goals",
    unit: "quote",
    delivery: "Online Video Meeting",
    isCustom: true,
    ctaLabel: "Book Video Meeting",
    features: [
      "Dedicated 1 on 1 expert strategy call",
      "Custom ad spend & scaling roadmap",
      "Multi-stage funnel & retargeting plan",
      "Dedicated campaign optimization",
      "Custom reporting & growth targets",
    ],
  },
];

export const ALL_SERVICE_PRICING: ServiceCategoryPricing[] = [
  {
    id: "websites",
    label: "Websites",
    eyebrow: "Web & Landing Pages",
    heading: "Website Pricing",
    description: "Fast, mobile-first websites designed to turn clicks into WhatsApp enquiries and sales.",
    note: "Domain & hosting billed separately at actual cost. 50% to start, 50% on launch.",
    plans: WEBSITE_PLANS,
  },
  {
    id: "meta-ads",
    label: "Meta Ads",
    eyebrow: "Data-Driven Paid Growth",
    heading: "Meta Ads",
    description: "We don't do experiments. We reach the right audience with data analysis and a data-driven approach.",
    note: "50% goes directly to ad spend and 50% to campaign management. On the ₹10,499 Starter pack, roughly ₹5,250 goes to Meta ads (~₹175/day) for testing and initial leads. Custom quotes available on an Online Video Meeting with Our Expert.",
    plans: META_ADS_PLANS,
  },
  {
    id: "logo-design",
    label: "Logo Design",
    eyebrow: "Branding & Identity",
    heading: "Logo Design",
    description: "Clean, scalable logos and complete brand systems ready for print and social media.",
    plans: [
      {
        id: "logo-basic",
        n: "01",
        name: "Basic Logo",
        tagline: "Clean logo delivery ready for every social platform.",
        price: "₹2,999",
        unit: "one-time",
        delivery: "Fast delivery",
        ctaLabel: "Get Basic Logo",
        features: [
          "Logo with SVG File",
          "High-Res PNG and JPG",
          "Sized for all social media platforms",
        ],
      },
      {
        id: "logo-standard",
        n: "02",
        name: "Standard Logo",
        tagline: "Logo paired with your brand colours and fonts.",
        price: "₹3,999",
        unit: "one-time",
        delivery: "3-5 days delivery",
        popular: true,
        ctaLabel: "Choose Standard Logo",
        features: [
          "SVG Logo file",
          "1 Concept",
          "Color Palette and Font Pairing",
          "High-Res PNG and JPG for social media",
        ],
      },
      {
        id: "logo-suite",
        n: "03",
        name: "Complete Brand Suite",
        tagline: "Everything your brand needs for a cohesive launch.",
        price: "₹10,999",
        unit: "one-time",
        delivery: "7-10 days delivery",
        ctaLabel: "Get Brand Suite",
        features: [
          "3 Concepts",
          "Primary, Secondary Logo, Icon and Suite",
          "Complete Brand Guide PDF",
          "Business Card, Banners and 3 Templates",
          "SVG, JPG, PNG and other Vector File Formats",
        ],
      },
    ],
  },
  {
    id: "video",
    label: "Video Shoot",
    eyebrow: "Production & Edits",
    heading: "Video Shoot & Edit",
    description: "Professional shoots and crisp edits designed to stop the scroll and drive enquiries.",
    note: "Travel outside Kanpur is quoted separately at actual cost.",
    plans: [
      {
        id: "video-3",
        n: "01",
        name: "3 Videos Pack",
        tagline: "3 Video Edits plus shoot for quick promotions.",
        price: "₹3,499",
        unit: "pack",
        delivery: "Shoot + Edit",
        ctaLabel: "Book 3 Videos",
        features: [
          "3 Video Edits + Shoot",
          "Vertical ready-to-post exports",
          "Clean cuts & colour grading",
        ],
      },
      {
        id: "video-7",
        n: "02",
        name: "7 Videos Pack",
        tagline: "Full batch of 7 edited videos plus shoot.",
        price: "₹7,499",
        unit: "pack",
        delivery: "Shoot + Edit",
        popular: true,
        ctaLabel: "Book 7 Videos",
        features: [
          "7 Video Edits + Shoot",
          "Captions, hooks & sound design",
          "Optimised for Reels & Meta ads",
        ],
      },
      {
        id: "video-custom",
        n: "03",
        name: "Custom Shoot",
        tagline: "Tailored commercial films, campaigns & volume shoots.",
        price: "Custom",
        pricePrefix: "Tailored quote",
        unit: "quote",
        delivery: "Online Video Meeting",
        isCustom: true,
        ctaLabel: "Schedule a Meeting",
        features: [
          "Custom number of videos & locations",
          "Commercial ad direction & scripting",
          "Online Video Meeting to plan your shoot",
        ],
      },
    ],
  },
  {
    id: "social-packages",
    label: "Social Media",
    eyebrow: "One-Time Campaign & Strategy Pack",
    heading: "Social Media Packages",
    description: "One-time growth & strategy packs. According to your niche and brand, we decide the quantity based on your type of business, audience and editing.",
    note: "One-time starter/revamp pack. Looking for ongoing monthly posting with fixed video & carousel counts? Check Social Media Management below.",
    plans: [
      {
        id: "sm-starter",
        n: "01",
        name: "Starter Pack",
        tagline: "For small businesses focused on reach and leads.",
        price: "₹4,999 - ₹10,999",
        pricePrefix: "Price range",
        unit: "per pack",
        delivery: "Reach & Leads",
        ctaLabel: "Start Starter Pack",
        features: [
          "Basic Video and Carousels",
          "For small businesses: reach and leads",
          "Quantity decided by your niche & brand",
          "Tailored to business type, audience & editing",
        ],
      },
      {
        id: "sm-growth",
        n: "02",
        name: "Growth & Revamp",
        tagline: "Profile revamp, strategy, content and 3 special campaigns.",
        price: "₹15,999 - ₹25,999",
        pricePrefix: "Price range",
        unit: "per pack",
        delivery: "Growth & Strategy",
        popular: true,
        ctaLabel: "Choose Growth Pack",
        features: [
          "Revamp Profile",
          "Growth & Content Strategy",
          "Video and Carousels",
          "Idea and Message planning",
          "3 Post Campaigns for special product or event",
          "Quantity decided by your niche & business type",
        ],
      },
      {
        id: "sm-custom",
        n: "03",
        name: "Custom Brand Plan",
        tagline: "According to your brand requirement. Schedule a meeting with us.",
        price: "Custom",
        pricePrefix: "Schedule a meeting",
        unit: "quote",
        delivery: "Online Video Meeting",
        isCustom: true,
        ctaLabel: "Schedule a Meeting",
        features: [
          "According to your brand requirement",
          "Campaign plus Promotion",
          "Story behind brand & brand building",
          "Complete Brand Identity focus",
        ],
      },
    ],
  },
  {
    id: "social-management",
    label: "Social Management",
    eyebrow: "Monthly Retainer Management",
    heading: "Social Media Management",
    description: "Ongoing monthly retainer with fixed deliverables for videos and carousels to keep your page active and growing.",
    note: "Monthly retainer with predictable output. Cancel or upgrade anytime with zero long-term lock-in.",
    plans: [
      {
        id: "smm-starter",
        n: "01",
        name: "Starter Management",
        tagline: "Consistent monthly video and carousel publishing.",
        price: "₹8,999",
        pricePrefix: "Starting from",
        unit: "per month",
        delivery: "Monthly plan",
        ctaLabel: "Start Management",
        features: [
          "4 Videos",
          "2 Carousels",
          "Captions & posting consistency",
        ],
      },
      {
        id: "smm-growth",
        n: "02",
        name: "Growth Management",
        tagline: "More videos and carousels for stronger reach.",
        price: "₹11,999",
        pricePrefix: "Starting from",
        unit: "per month",
        delivery: "Monthly plan",
        popular: true,
        ctaLabel: "Choose Growth Plan",
        features: [
          "6 Videos",
          "4 Carousels",
          "Consistent captions & strategy",
        ],
      },
      {
        id: "smm-custom",
        n: "03",
        name: "Custom Management",
        tagline: "Custom video and carousel volume tailored to your goals.",
        price: "Custom",
        pricePrefix: "Tailored quote",
        unit: "quote",
        delivery: "Online Video Meeting",
        isCustom: true,
        ctaLabel: "Schedule a Meeting",
        features: [
          "Custom monthly video & carousel count",
          "Tailored campaigns & brand goals",
          "Online Video Meeting with Our Expert",
        ],
      },
    ],
  },
];
