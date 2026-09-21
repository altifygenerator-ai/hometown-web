import type { LocationData } from "./types";
import { createPageMetadata } from "@/lib/seo";

const siteUrl = "https://www.hometownwebservicesar.com";

export const amityLocation: LocationData = {
  city: "Amity",
  state: "AR",
  slug: "amity-ar",
  url: `${siteUrl}/locations/amity-ar`,

  metadata: createPageMetadata({
    title: "Web Design in Amity, AR | Local Small Business Websites",
    description:
      "Local web design in Amity, Arkansas from Hometown Web Services for contractors, service businesses, shops, local organizations, tourism businesses, and nearby small towns.",
    path: "/locations/amity-ar",
  }),

  hero: {
    eyebrow: "Amity Web Design",
    title:
      "Web design in Amity from somebody who is actually local.",
    description:
      "Hometown Web Services is based in Amity, Arkansas. I build websites, web apps, local SEO structure, and practical online marketing for small businesses here and across the surrounding Southwest Arkansas area.",
    primaryCta: "Get a free preview",
    secondaryCta: "View services",
  },

  trustItems: [
    "Based in Amity, Arkansas",
    "Free website preview before you pay",
    "Websites, apps, SEO, and marketing",
  ],

  intro: {
    eyebrow: "Small-town and local on purpose",
    title:
      "A local website should make a good business easier to find and easier to trust.",
    paragraphs: [
      "Hometown Web Services is based right here in Amity. That means the local side is not a generic service-area claim. I work around the same small towns, local businesses, tourism traffic, contractors, property services, rentals, and word-of-mouth networks that a lot of my clients rely on.",
      "Some Amity businesses only need a clean website and a better Google presence. Others need service pages, a booking or application flow, an internal tool, ads, or help keeping social media active. The build should match the business instead of forcing every company into the same package.",
      "I can work from what you already have — Facebook, photos, reviews, current pricing, service areas, and an old website if there is one — then turn it into something clearer and easier for customers to use.",
    ],
  },

  services: [
    {
      title: "Small business website design",
      text: "Clean, mobile-friendly websites for local service businesses, shops, contractors, rentals, organizations, and companies that need a stronger place online.",
    },
    {
      title: "Local SEO & Google structure",
      text: "Service pages, metadata, location wording, Google Business Profile support, and site structure built around the areas and searches that matter.",
    },
    {
      title: "App development & business systems",
      text: "Web apps, admin tools, booking flows, portals, dashboards, and custom software when a normal website is not enough.",
    },
    {
      title: "Google Ads & social marketing",
      text: "Paid search, landing pages, social content, ad creative, and Facebook or Instagram campaigns for businesses that want more reach.",
    },
  ],

  seoBlock: {
    eyebrow: "Home base",
    title: "Amity is the clearest local signal Hometown has — and the site should show it.",
    text:
      "The business address, Google Business Profile, phone, website, and local page all support the same real-world location. From Amity, Hometown works outward into Glenwood, Arkadelphia, Hot Springs, and other Arkansas markets where the project is a fit.",
    nearbyAreas: [
      "Glenwood",
      "Arkadelphia",
      "Caddo Valley",
      "Kirby",
      "Bismarck",
      "Pike County",
      "Clark County",
    ],
  },

  industries: [
    "Contractors and remodelers",
    "Cleaning companies",
    "Property services",
    "Restaurants and local food",
    "Cabins and vacation rentals",
    "Tourism and community projects",
    "Local shops",
    "Professional and home services",
  ],

  faqs: [
    {
      question: "Is Hometown Web Services actually based in Amity?",
      answer:
        "Yes. Hometown Web Services is based in Amity, Arkansas and serves local businesses here as well as clients across nearby Arkansas communities.",
    },
    {
      question: "Do you build more than basic websites?",
      answer:
        "Yes. I also build custom web apps and business systems and can help with local SEO, Google Ads, and social media marketing.",
    },
    {
      question: "Can you build a free website preview first?",
      answer:
        "Yes. For website projects, I can put together a working preview so you can see the design direction before paying or committing.",
    },
    {
      question: "Do you work with businesses outside Amity?",
      answer:
        "Yes. Amity is the home base, but I work with businesses around Glenwood, Arkadelphia, Hot Springs, Central Arkansas, and other areas when the project is a good fit.",
    },
  ],

  schema: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteUrl}/locations/amity-ar#service`,
      name: "Web Design in Amity, Arkansas",
      url: `${siteUrl}/locations/amity-ar`,
      provider: {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#business`,
        name: "Hometown Web Services",
        url: siteUrl,
        telephone: "+18708282562",
      },
      areaServed: {
        "@type": "City",
        name: "Amity",
        addressRegion: "AR",
      },
      serviceType: [
        "Web Design",
        "Local SEO",
        "App Development",
        "Google Ads Management",
        "Social Media Marketing",
      ],
      description:
        "Local website design, web app development, local SEO, Google Ads, and social media marketing for Amity, Arkansas small businesses.",
    },
  ],
};
