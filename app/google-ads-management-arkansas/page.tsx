import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { createPageMetadata } from "@/lib/seo";
import {
  PHONE_CALL_URL,
  PHONE_DASHED,
  PHONE_TEXT_URL,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Google Ads Management for Arkansas Small Businesses",
  description:
    "Google Ads management for Arkansas small businesses and service companies, including paid search setup, keyword targeting, local campaigns, landing pages, conversion tracking, and ongoing optimization.",
  path: "/google-ads-management-arkansas",
});

const items = [
  {
    title: "Search campaign setup",
    text: "Campaigns organized around the services, locations, and search intent that actually match what the business wants to sell.",
  },
  {
    title: "Keyword & search-term cleanup",
    text: "Build around useful searches, add negative keywords, and cut obvious waste instead of paying for every vaguely related click.",
  },
  {
    title: "Location & schedule targeting",
    text: "Keep the campaign focused on the towns, service area, days, and hours that make sense for the business.",
  },
  {
    title: "Landing page alignment",
    text: "Paid traffic should land on a page that clearly matches the ad, explains the offer, and makes calling or requesting a quote easy.",
  },
  {
    title: "Conversion tracking",
    text: "Track meaningful actions such as calls, form submissions, bookings, or other lead events so decisions are based on more than click volume.",
  },
  {
    title: "Ongoing optimization",
    text: "Review search terms, budgets, campaign structure, weak ads, landing-page friction, and where money is being spent without enough value.",
  },
];

const faqs = [
  {
    question: "Do you guarantee a certain number of leads?",
    answer:
      "No. Good ad management can improve targeting, reduce obvious waste, and make the campaign cleaner, but lead volume and cost still depend on the market, offer, competition, budget, website, and follow-up.",
  },
  {
    question: "Can you build the landing page too?",
    answer:
      "Yes. In many cases that is the better setup because the ad and landing page can be built around the same service, location, and conversion goal.",
  },
  {
    question: "Do you work with small local budgets?",
    answer:
      "Yes, when the market and service make sense for it. A smaller budget usually means the campaign has to be more focused about geography, services, and keywords instead of trying to advertise everything at once.",
  },
  {
    question: "Can you clean up an existing Google Ads account?",
    answer:
      "Yes. I can review the current campaign structure, keywords, search terms, locations, ads, landing pages, and tracking and point out where the setup is weak or wasteful.",
  },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/google-ads-management-arkansas#service`,
    name: "Google Ads Management for Arkansas Small Businesses",
    url: `${SITE_URL}/google-ads-management-arkansas`,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "Hometown Web Services",
      url: SITE_URL,
    },
    areaServed: { "@type": "State", name: "Arkansas" },
    serviceType: [
      "Google Ads Management",
      "Paid Search Advertising",
      "Search Campaign Management",
      "Landing Page Design",
      "Conversion Tracking",
    ],
    description:
      "Google Ads campaign setup and management for Arkansas small businesses, contractors, and service companies.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
];

export default function GoogleAdsPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        <section className="relative overflow-hidden bg-depth px-6 pb-20 pt-32 md:pb-24 md:pt-40">
          <div className="pointer-events-none absolute right-[-180px] top-[-180px] h-[460px] w-[460px] rounded-full bg-[var(--accent)] opacity-[0.08] blur-[120px]" />
          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-end">
              <div>
                <p className="section-kicker mb-5">Google Ads management in Arkansas</p>
                <h1 className="text-balance max-w-4xl text-5xl leading-[0.95] tracking-[-0.05em] md:text-7xl">
                  Paid search built around the calls and leads you actually want.
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
                  I help Arkansas small businesses run cleaner Google Ads
                  campaigns with tighter targeting, better landing pages,
                  conversion tracking, and less money disappearing into searches
                  that were never likely to turn into a customer.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <a href={PHONE_TEXT_URL} className="btn btn-primary">
                    Text about Google Ads
                  </a>
                  <Link href="/local-seo-arkansas" className="btn btn-secondary">
                    See local SEO
                  </Link>
                </div>
              </div>

              <div className="premium-shell rounded-[2rem] p-7">
                <p className="text-sm font-medium text-[var(--text-main)]">
                  A practical campaign should answer four things
                </p>
                <div className="mt-5 grid gap-3">
                  {[
                    "What exact service are we paying to advertise?",
                    "Where do you actually want the leads from?",
                    "What counts as a real conversion?",
                    "Does the landing page match the search and the ad?",
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-[var(--border-soft)] bg-white/75 px-4 py-3 text-sm text-[var(--text-soft)]">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--bg-alt)] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="section-kicker mb-4">What I handle</p>
                <h2 className="text-4xl leading-tight md:text-6xl">
                  The campaign, the search intent, and the page behind the click.
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
                Ads are easier to judge when the account is structured cleanly
                and the conversion path makes sense. A lot of wasted spend starts
                before the click ever happens.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <div key={item.title} className="rounded-[1.75rem] border border-[var(--border-soft)] bg-white p-6 shadow-[var(--shadow-soft)]">
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="section-kicker mb-4">Hands-on, not a giant agency package</p>
              <h2 className="text-4xl leading-tight md:text-5xl">
                Ads should fit the business you actually have.
              </h2>
              <p className="mt-6 max-w-md leading-8 text-[var(--text-soft)]">
                I have worked with local-business advertising and lead-focused
                campaigns enough to know that bigger budgets do not fix weak
                targeting, a vague offer, or a bad landing page. The setup has
                to make sense first.
              </p>
            </div>

            <div className="space-y-5">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-[1.75rem] border border-[var(--border-soft)] bg-white p-6">
                  <h3 className="text-xl">{faq.question}</h3>
                  <p className="mt-3 leading-7 text-[var(--text-soft)]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-[var(--text-main)] px-6 py-12 text-white md:px-10 md:py-16">
            <h2 className="max-w-3xl text-4xl leading-tight md:text-6xl">
              Already spending money on Google Ads and not sure what it is doing?
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              Send me what you are advertising, the area you serve, and what a
              good lead looks like. I can look at the structure and tell you
              where I would start.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={PHONE_TEXT_URL} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
                Text {PHONE_DASHED}
              </a>
              <a href={PHONE_CALL_URL} className="self-center text-sm text-white/70">
                Call {PHONE_DASHED} →
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
