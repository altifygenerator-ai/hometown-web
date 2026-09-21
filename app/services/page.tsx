import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import PricingSection from "@/components/sections/PricingSection";
import { createPageMetadata } from "@/lib/seo";
import {
  GOOGLE_PROFILE_URL,
  PHONE_CALL_URL,
  PHONE_DASHED,
  PHONE_TEXT_URL,
} from "@/lib/site";

const siteUrl = "https://www.hometownwebservicesar.com";

export const metadata: Metadata = createPageMetadata({
  title: "Web Design, App Development & Marketing Services in Arkansas",
  description:
    "Hometown Web Services builds Arkansas small-business websites and web apps and also provides local SEO, Google Ads, social media marketing, redesigns, and ongoing support.",
  path: "/services",
});

const services = [
  {
    title: "Website Design",
    text: "Clean, modern small-business websites built around your services, proof, local search, and the actions you want customers to take.",
    href: "/free-preview",
  },
  {
    title: "App Development",
    text: "Custom web apps, SaaS products, MVPs, dashboards, booking tools, and user-facing software built around the actual workflow.",
    href: "/app-development-arkansas",
  },
  {
    title: "Custom Business Systems",
    text: "Application flows, admin dashboards, staff portals, customer portals, and internal tools that replace messy manual processes.",
    href: "/custom-business-systems",
  },
  {
    title: "Local SEO",
    text: "Service pages, location structure, metadata, internal linking, Google Business Profile support, and local visibility work.",
    href: "/local-seo-arkansas",
  },
  {
    title: "Google Ads Management",
    text: "Paid search campaign setup and management with keyword intent, location targeting, landing pages, tracking, and search-term cleanup.",
    href: "/google-ads-management-arkansas",
  },
  {
    title: "Social Media Marketing",
    text: "Local business content, post planning, ad creative, Facebook and Instagram campaigns, and practical social support.",
    href: "/social-media-marketing-arkansas",
  },
  {
    title: "Website Redesigns",
    text: "Rebuild outdated or hard-to-use sites with better mobile layout, clearer services, stronger trust, and cleaner search structure.",
    href: "/website-redesigns",
  },
  {
    title: "Website Maintenance",
    text: "Ongoing updates, content changes, fixes, new photos, service changes, and practical support after the site goes live.",
    href: "/website-maintenance",
  },
  {
    title: "Contractor & Local Service Websites",
    text: "Websites and lead-focused layouts for contractors, cleaners, property services, repair companies, and other local businesses.",
    href: "/contractor-websites",
  },
];

const resultPoints = [
  {
    title: "The message and the system match",
    text: "The website, app, ad, landing page, or social content is built around the same actual offer instead of feeling like separate pieces.",
  },
  {
    title: "Customers get a clearer next step",
    text: "Calls, quote requests, bookings, applications, signups, and contact paths are easier to understand and use.",
  },
  {
    title: "You can grow without rebuilding everything",
    text: "Start with the useful version, then add deeper SEO, paid traffic, automations, dashboards, or app functionality when it makes sense.",
  },
];

const faqs = [
  {
    question: "Do you only build websites?",
    answer:
      "No. Websites are still a major part of Hometown, but I also build custom web apps and business systems and can help with local SEO, Google Ads, and social media marketing.",
  },
  {
    question: "Can you build an app idea from scratch?",
    answer:
      "Yes, when it is a good fit for a web app or SaaS-style product. We can start with the core workflow, build a useful first version, and grow it in stages.",
  },
  {
    question: "Can you manage Google Ads and the landing page together?",
    answer:
      "Yes. That is usually cleaner than sending paid traffic to a page that was never built for the campaign. The ad, keyword intent, landing page, and conversion tracking should support each other.",
  },
  {
    question: "Do you offer social media posting and paid social ads?",
    answer:
      "Yes. I can help with practical local-business content, post planning, ad creative, and Facebook or Instagram campaigns depending on what the business actually needs.",
  },
];

const servicesSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/services#service`,
    name: "Web Design, App Development and Digital Marketing Services in Arkansas",
    url: `${siteUrl}/services`,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: "Hometown Web Services",
      url: siteUrl,
    },
    areaServed: {
      "@type": "State",
      name: "Arkansas",
    },
    serviceType: [
      "Web Design",
      "App Development",
      "Web App Development",
      "Custom Business Systems",
      "Local SEO",
      "Google Ads Management",
      "Social Media Marketing",
      "Website Redesigns",
      "Website Maintenance",
    ],
    description:
      "Web design, custom web apps, local SEO, Google Ads, social media marketing, redesigns, and ongoing website support for Arkansas small businesses.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/services#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(servicesSchema),
          }}
        />

        <section className="relative overflow-hidden py-24 md:py-28">
          <div className="pointer-events-none absolute right-[-160px] top-[-140px] h-[420px] w-[420px] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[120px]" />

          <div className="relative z-10 mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <p className="mb-5 text-sm text-[var(--text-soft)]">
                  Websites • Apps • SEO • Ads • Social
                </p>

                <h1 className="max-w-4xl text-4xl leading-tight md:text-6xl">
                  Practical online services for Arkansas businesses that need more than one disconnected piece.
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-soft)]">
                  Hometown started with websites, but a lot of businesses need
                  more than pages. I build websites and web apps and can also
                  help with local SEO, Google Ads, social media, redesigns, and
                  the systems behind the customer experience.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link href="/free-preview" className="btn btn-primary">
                    Start with a website preview
                  </Link>

                  <a
                    href={PHONE_TEXT_URL}
                    className="btn btn-secondary"
                  >
                    Text about a project
                  </a>
                </div>
              </div>

              <div className="premium-shell rounded-[2rem] p-6">
                <p className="text-sm font-medium text-[var(--text-main)]">
                  Pick the problem first
                </p>

                <div className="mt-5 grid gap-3">
                  {[
                    "Need a better website or landing page.",
                    "Need an app, dashboard, portal, or custom workflow.",
                    "Need to show up better in local Google searches.",
                    "Need paid traffic through Google or social ads.",
                    "Need consistent social content without agency fluff.",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-[var(--border-soft)] bg-white/75 px-4 py-3 text-sm text-[var(--text-soft)]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--bg-alt)] py-24 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="section-kicker mb-4">What I can handle</p>
                <h2 className="max-w-xl text-3xl leading-tight md:text-5xl">
                  One place for the website, the app, and the marketing around it.
                </h2>
              </div>

              <p className="max-w-2xl text-lg leading-relaxed text-[var(--text-soft)]">
                Not every business needs every service. The point is that the
                pieces can be planned together instead of sending the website,
                ads, SEO, social, and software in five different directions.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="rounded-[1.5rem] border border-[var(--border-soft)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
                >
                  <h3 className="text-xl">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                    {service.text}
                  </p>
                  <span className="mt-5 inline-flex text-sm font-medium text-[var(--text-main)]">
                    Learn more →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="section-kicker mb-4">How I think about it</p>
                <h2 className="max-w-md text-3xl leading-tight md:text-5xl">
                  The work should connect to an actual business goal.
                </h2>
              </div>

              <div className="space-y-8">
                {resultPoints.map((item, index) => (
                  <div
                    key={item.title}
                    className="grid gap-4 border-b border-[var(--border-soft)] pb-8 sm:grid-cols-[auto_1fr]"
                  >
                    <div className="text-sm text-[var(--text-soft)]">
                      0{index + 1}
                    </div>
                    <div>
                      <h3 className="text-2xl leading-tight">{item.title}</h3>
                      <p className="mt-3 max-w-2xl leading-relaxed text-[var(--text-soft)]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div id="pricing">
          <PricingSection />
        </div>

        <section className="bg-[var(--bg-alt)] py-24 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="section-kicker mb-4">Common questions</p>
                <h2 className="max-w-md text-3xl leading-tight md:text-5xl">
                  Start with what you need fixed.
                </h2>
              </div>

              <div className="space-y-6">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="border-b border-[var(--border-soft)] pb-6"
                  >
                    <h3 className="text-xl">{faq.question}</h3>
                    <p className="mt-3 leading-relaxed text-[var(--text-soft)]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-[var(--text-main)] px-6 py-12 text-white md:px-10 md:py-16 lg:px-14">
              <div className="pointer-events-none absolute right-[-120px] top-[-120px] h-[360px] w-[360px] rounded-full bg-white/10 blur-[100px]" />

              <div className="relative z-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                <div>
                  <p className="mb-5 text-sm text-white/60">
                    Tell me what you are trying to do
                  </p>

                  <h2 className="max-w-2xl text-3xl leading-tight md:text-5xl">
                    Website, app, ads, social, or something custom — start with the problem.
                  </h2>

                  <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
                    If you are not sure what the technical answer is, that is
                    fine. Explain what you are doing now, what is not working,
                    and what you want customers or staff to be able to do.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <Link
                      href="/free-preview"
                      className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                    >
                      Get a website preview
                    </Link>

                    <a
                      href={PHONE_CALL_URL}
                      className="text-sm text-white/65 transition hover:text-white"
                    >
                      Call {PHONE_DASHED} →
                    </a>

                    <a
                      href={PHONE_TEXT_URL}
                      className="text-sm text-white/65 transition hover:text-white"
                    >
                      Text {PHONE_DASHED} →
                    </a>

                    <a
                      href={GOOGLE_PROFILE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-white/65 transition hover:text-white"
                    >
                      View Google profile →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
