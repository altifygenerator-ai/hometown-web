import type { LocationData } from "./types";
import { createPageMetadata } from "@/lib/seo";

const siteUrl = "https://www.hometownwebservicesar.com";

export const littleRockLocation: LocationData = {
  city: "Little Rock",
  state: "AR",
  slug: "little-rock-ar",
  url: `${siteUrl}/locations/little-rock-ar`,

  metadata: createPageMetadata({
    title: "Little Rock Web Design & Local SEO for Small Businesses",
    description:
      "Web design and local SEO for Little Rock contractors, home service companies, restaurants, professional services, shops, and small businesses competing across the metro.",
    path: "/locations/little-rock-ar",
  }),

  hero: {
    eyebrow: "Little Rock Web Design & Local SEO",
    title:
      "Web design and local SEO in Little Rock for businesses competing in a bigger market.",
    description:
      "I build clean, mobile-friendly websites for Little Rock contractors, home service companies, restaurants, shops, professional services, and local businesses that need stronger trust, better structure, and clearer local search signals.",
    primaryCta: "Get a free preview",
    secondaryCta: "View services",
  },

  trustItems: [
    "Built for competitive local markets",
    "Mobile-first and Google-ready",
    "Clear calls, quotes, and contact paths",
  ],

  intro: {
    eyebrow: "Built for Little Rock businesses",
    title:
      "A stronger website for businesses that need to stand out in a crowded local search market.",
    paragraphs: [
      "Little Rock businesses are not just competing with the shop down the street. They are competing with agencies, franchises, older established brands, map listings, directories, and dozens of local service providers showing up in the same search results.",
      "A stronger website helps your business look more credible, explain services clearly, support local SEO, and give customers a simple path to call, text, book, or request a quote.",
      "For home service companies especially, that usually means stronger service pages, clearer coverage areas, better review and project proof, fast mobile contact options, and a site that supports the Google Business Profile instead of contradicting it.",
    ],
  },

  services: [
    {
      title: "Small business website design",
      text: "Professional websites for Little Rock businesses that need to look trustworthy and make a strong first impression.",
    },
    {
      title: "Home service & contractor websites",
      text: "Websites for contractors, cleaners, repair businesses, property services, remodelers, and other companies that depend on local leads.",
    },
    {
      title: "Local SEO for Little Rock service companies",
      text: "Service pages, location structure, metadata, internal linking, and Google Business Profile support built around local search intent.",
    },
    {
      title: "Landing pages for paid traffic",
      text: "Focused pages for Google Ads or social campaigns when the business needs a clearer conversion path than the general homepage.",
    },
  ],

  seoBlock: {
    eyebrow: "Competitive visibility",
    title: "Little Rock search results are crowded. Your site needs stronger signals.",
    text:
      "A good website gives Google and customers clearer information about your services, location, proof, service areas, and contact options. In a larger market, weak or thin pages are easier to get buried. Local SEO works best when the website, Google Business Profile, reviews, service pages, and real business information all support the same story.",
    nearbyAreas: [
      "North Little Rock",
      "Maumelle",
      "Bryant",
      "Benton",
      "Sherwood",
      "Pulaski County",
    ],
  },

  industries: [
    "Contractors and remodelers",
    "Home service companies",
    "Professional services",
    "Restaurants and local shops",
    "Cleaning companies",
    "Repair businesses",
    "Consultants and local brands",
    "Tourism and hospitality businesses",
  ],

  faqs: [
    {
      question: "Do you build websites for Little Rock service businesses?",
      answer:
        "Yes. I build websites for Little Rock contractors, cleaners, repair companies, home service businesses, restaurants, professional services, shops, and other local companies.",
    },
    {
      question: "Can you help a Little Rock home service company with local SEO?",
      answer:
        "Yes. I can improve the website structure, service pages, location targeting, metadata, internal links, and Google Business Profile support so the business has a stronger local search foundation.",
    },
    {
      question: "Is Little Rock harder to rank in than smaller Arkansas towns?",
      answer:
        "Usually, yes. Bigger markets tend to have more competition, so the site needs stronger service pages, better structure, more trust signals, and a cleaner local SEO foundation.",
    },
    {
      question: "Can you build a landing page for Google Ads?",
      answer:
        "Yes. A focused landing page can be built around the service, location, and action the campaign is trying to generate.",
    },
  ],

  schema: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteUrl}/locations/little-rock-ar#service`,
      name: "Web Design and Local SEO in Little Rock, Arkansas",
      url: `${siteUrl}/locations/little-rock-ar`,
      provider: {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#business`,
        name: "Hometown Web Services",
        url: siteUrl,
      },
      areaServed: {
        "@type": "City",
        name: "Little Rock",
        addressRegion: "AR",
      },
      serviceType: [
        "Web Design",
        "Local SEO",
        "Home Service Website Design",
        "Contractor Website Design",
        "Landing Page Design",
      ],
      description:
        "Web design and local SEO for Little Rock, Arkansas contractors, home service businesses, restaurants, professional services, shops, and local companies.",
    },
  ],
};
