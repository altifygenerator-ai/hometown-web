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
  title: "Social Media Marketing for Arkansas Small Businesses",
  description:
    "Social media marketing for Arkansas small businesses, including local Facebook and Instagram content, post planning, ad creative, paid social campaigns, and website-connected promotions.",
  path: "/social-media-marketing-arkansas",
});

const services = [
  {
    title: "Local business posts",
    text: "Plainspoken posts built around the actual business, recent work, current offers, local areas, and things people would realistically respond to.",
  },
  {
    title: "Content planning",
    text: "A usable mix of service posts, proof, engagement, seasonal content, local relevance, offers, and reminders instead of repeating the same template every week.",
  },
  {
    title: "Ad creative & copy",
    text: "Graphics, short-form copy, campaign angles, and landing-page messages that are built to work together instead of feeling like separate pieces.",
  },
  {
    title: "Facebook & Instagram ads",
    text: "Paid social campaigns for awareness, leads, local offers, website traffic, and retargeting when the audience and budget make sense.",
  },
  {
    title: "Page cleanup",
    text: "Tighten the business info, calls to action, profile presentation, pinned content, and the path from social media to the website or contact method.",
  },
  {
    title: "Website-connected campaigns",
    text: "Send people to a page that matches the post or ad instead of dumping every campaign onto the homepage and hoping they figure it out.",
  },
];

const faqs = [
  {
    question: "Do you write the posts too?",
    answer:
      "Yes. I can help write and plan local-business posts that sound like the business instead of generic agency copy.",
  },
  {
    question: "Can you make the graphics and ads?",
    answer:
      "Yes. Social support can include campaign concepts, ad creative, simple branded graphics, copy, and the website or landing page the campaign points to.",
  },
  {
    question: "Do you run Facebook and Instagram ads?",
    answer:
      "Yes, depending on the campaign. Paid social works best when the offer, audience, creative, landing page, and follow-up path all make sense together.",
  },
  {
    question: "Do I need to post every day?",
    answer:
      "No. Most small local businesses are better off with useful, consistent content than forcing daily filler posts just to look active.",
  },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/social-media-marketing-arkansas#service`,
    name: "Social Media Marketing for Arkansas Small Businesses",
    url: `${SITE_URL}/social-media-marketing-arkansas`,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "Hometown Web Services",
      url: SITE_URL,
    },
    areaServed: { "@type": "State", name: "Arkansas" },
    serviceType: [
      "Social Media Marketing",
      "Facebook Marketing",
      "Instagram Marketing",
      "Facebook Ads",
      "Instagram Ads",
      "Social Media Content",
      "Ad Creative",
    ],
    description:
      "Social content, ad creative, Facebook and Instagram campaigns, and website-connected marketing for Arkansas small businesses.",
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

export default function SocialMediaMarketingPage() {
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
            <div className="grid gap-12 lg:grid-cols-[1fr_0.88fr] lg:items-end">
              <div>
                <p className="section-kicker mb-5">Social media marketing in Arkansas</p>
                <h1 className="text-balance max-w-4xl text-5xl leading-[0.95] tracking-[-0.05em] md:text-7xl">
                  Social content that sounds like the business, not a marketing template.
                </h1>

                <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
                  I help Arkansas small businesses with Facebook and Instagram
                  content, post planning, ad creative, paid social campaigns,
                  and the landing pages behind them. The goal is consistency and
                  useful attention, not posting filler just to stay busy.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a href={PHONE_TEXT_URL} className="btn btn-primary">
                    Text about social marketing
                  </a>
                  <Link href="/google-ads-management-arkansas" className="btn btn-secondary">
                    See Google Ads
                  </Link>
                </div>
              </div>

              <div className="premium-shell rounded-[2rem] p-7">
                <p className="text-sm font-medium text-[var(--text-main)]">
                  A better mix than endless sales posts
                </p>
                <div className="mt-5 grid gap-3">
                  {[
                    "Recent work and proof",
                    "Service reminders",
                    "Local and seasonal content",
                    "Engagement posts",
                    "Offers and lead campaigns",
                    "Paid social when it makes sense",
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
                <p className="section-kicker mb-4">What this can include</p>
                <h2 className="text-4xl leading-tight md:text-6xl">
                  Organic content and paid social built around the same business.
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
                A small business usually does not need a complicated content
                machine. It needs good proof, clear offers, a recognizable
                voice, and enough consistency that customers can tell the
                business is active.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((item) => (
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
              <p className="section-kicker mb-4">Built for local businesses</p>
              <h2 className="text-4xl leading-tight md:text-5xl">
                The feed should look active without feeling fake.
              </h2>
              <p className="mt-6 max-w-md leading-8 text-[var(--text-soft)]">
                The strongest local-business content usually comes from real
                work, real photos, useful information, current offers, and the
                way the owner actually talks. That is the direction I build
                around.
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
              Need help keeping the page active or turning a local offer into a campaign?
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              Send me the business, the platforms you use, and what you want
              more of — calls, messages, bookings, awareness, or repeat
              customers. We can build the content around that.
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
