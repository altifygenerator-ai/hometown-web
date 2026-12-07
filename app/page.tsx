import EditorialLinks from "@/components/EditorialLinks";
import type { Metadata } from "next";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import FeaturedWork from "@/components/sections/FeaturedWork";
import ServicesPreview from "@/components/sections/ServicesPreview";
import Process from "@/components/sections/Process";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Testimonials from "@/components/sections/Testimonials";
import FAQSection from "@/components/sections/FAQSection";
import { homeFaqs } from "@/data/home-faqs";
import VacationRentalPreview from "@/components/sections/VacationRentalPreview";
import CustomSystemsPreview from "@/components/sections/CustomSystemsPreview";
import MarketingPreview from "@/components/sections/MarketingPreview";
import { createPageMetadata } from "@/lib/seo";

const siteUrl = "https://www.hometownwebservicesar.com";

export const metadata: Metadata = createPageMetadata({
  title: "Affordable Arkansas Web Design – Websites From $200",
  description:
    "Arkansas small business websites from $200, plus local SEO, custom booking systems and web apps. Based in Amity, serving Hot Springs and surrounding areas.",
  path: "/",
});

const homeSchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/#webpage`,
    url: siteUrl,
    name: "Small Business Web Design in Arkansas",
    description:
      "Custom websites, web apps, local SEO, Google Ads, and social media support for Arkansas small businesses.",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#business`,
    },
    mainEntity: {
      "@id": `${siteUrl}/#business`,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
];

export default function Page() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeSchema),
        }}
      />

      <Header />
      <Hero />
      <FeaturedWork />
      <ServicesPreview />
      <VacationRentalPreview />
      <CustomSystemsPreview />
      <MarketingPreview />
      <Process />
      <Testimonials />
      <FAQSection />
      <EditorialLinks cases={["mayos-home-remodeling","find-a-place-booking","red-dirt-property-services","at-living-water-cabins"]} guides={["small-business-website-cost-arkansas"]} heading="Real projects and straightforward website pricing" />
      <CTA />
      <Footer />
    </main>
  );
}
