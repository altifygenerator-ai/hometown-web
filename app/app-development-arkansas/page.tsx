import EditorialLinks from "@/components/EditorialLinks";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioMedia from "@/components/PortfolioMedia";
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
  title: "App Development in Arkansas | Web Apps & Business Software",
  description:
    "Custom app development for Arkansas businesses and product ideas, including web apps, SaaS MVPs, dashboards, booking systems, portals, workflows, payments, and saved user data.",
  path: "/app-development-arkansas",
});

const appTypes = [
  {
    title: "SaaS & MVP builds",
    text: "A focused first version of a software product with the core workflow, accounts, saved data, subscriptions, or repeat-use features.",
  },
  {
    title: "Business web apps",
    text: "Custom tools built around a real business process instead of forcing the workflow into a generic off-the-shelf platform.",
  },
  {
    title: "Dashboards & portals",
    text: "Admin dashboards, customer portals, staff areas, role-based access, status views, and organized management screens.",
  },
  {
    title: "Booking & application flows",
    text: "Availability, calendars, applications, intake, review steps, payments, notifications, and approval workflows.",
  },
  {
    title: "Workflow automation",
    text: "Move repetitive steps out of scattered texts, spreadsheets, and manual follow-up into a cleaner system.",
  },
  {
    title: "Product UI & iteration",
    text: "Design the interface around how people actually use the product, then improve it as the real workflow becomes clearer.",
  },
];

const faqs = [
  {
    question: "Do you build mobile apps?",
    answer:
      "My current app work is strongest in modern web apps that work across desktop and mobile browsers. If a project specifically needs a native iPhone or Android app, that can be scoped separately rather than pretending every idea needs a native build.",
  },
  {
    question: "Can you build an MVP from an idea?",
    answer:
      "Yes. The best place to start is the main problem, the user, and the one workflow the first version absolutely needs to solve. The first release should be useful before it is huge.",
  },
  {
    question: "Can an app include payments, accounts, email, or admin tools?",
    answer:
      "Yes. Depending on the project, a web app can include user accounts, saved data, payments, subscriptions, automated email, roles, admin dashboards, search, status tracking, and other business logic.",
  },
  {
    question: "Do you already have app examples?",
    answer:
      "Yes. Find A Place Booking is a live vacation rental marketplace. Webvidence is a prospecting app, SoftWeek is a homeschool curriculum planner, and other Hometown builds include recruiting and admin systems.",
  },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/app-development-arkansas#service`,
    name: "App Development in Arkansas",
    url: `${SITE_URL}/app-development-arkansas`,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "Hometown Web Services",
      url: SITE_URL,
    },
    areaServed: {
      "@type": "State",
      name: "Arkansas",
    },
    serviceType: [
      "App Development",
      "Web App Development",
      "SaaS Development",
      "MVP Development",
      "Dashboard Development",
      "Customer Portal Development",
      "Booking System Development",
      "Custom Business Software",
    ],
    description:
      "Custom web app, SaaS MVP, dashboard, portal, workflow, booking-system, and business-software development for Arkansas businesses and product ideas.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/app-development-arkansas#faq`,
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

export default function AppDevelopmentPage() {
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
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
              <div>
                <p className="section-kicker mb-5">Arkansas app development</p>
                <h1 className="text-balance max-w-4xl text-5xl leading-[0.95] tracking-[-0.05em] md:text-7xl">
                  Custom web apps built around the workflow, not a pile of features.
                </h1>

                <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
                  I build web apps, SaaS-style products, dashboards, portals,
                  booking flows, and custom business software for ideas that need
                  more than a normal website. Webvidence and SoftWeek are two
                  current product examples.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a href={PHONE_TEXT_URL} className="btn btn-primary">
                    Text about your app idea
                  </a>
                  <Link href="/custom-business-systems" className="btn btn-secondary">
                    See business systems
                  </Link>
                </div>
              </div>

              <div className="premium-shell overflow-hidden rounded-[2rem] p-3">
                <video
                  src="/app-development/webvidence-demo.mp4"
                  poster="/app-development/webvidence-demo-poster.jpg"
                  controls
                  playsInline
                  preload="none"
                  className="aspect-video w-full rounded-[1.5rem] bg-black object-cover"
                />
                <div className="p-5">
                  <p className="text-sm font-medium text-[var(--text-main)]">
                    Webvidence
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--text-soft)]">
                    Prospect search, evidence-backed outreach, saved prospects,
                    follow-up workflow, settings, and repeat-use product logic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--bg-alt)] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="section-kicker mb-4">What I build</p>
                <h2 className="text-4xl leading-tight md:text-6xl">
                  Useful software first. Extra features second.
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
                App projects get expensive and messy when everything gets treated
                as required on day one. I would rather build the core workflow
                cleanly, make it usable, then grow from real feedback.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {appTypes.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.75rem] border border-[var(--border-soft)] bg-white p-6 shadow-[var(--shadow-soft)]"
                >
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
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="section-kicker mb-4">Current product proof</p>
                <h2 className="text-4xl leading-tight md:text-6xl">
                  Real booking platforms and working web apps.
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
                They solve completely different problems, which is the point:
                the app should be shaped around the user and workflow instead of
                forcing every idea into the same template.
              </p>
            </div>

            <article className="mb-8 rounded-[2rem] border border-[var(--border-soft)] bg-white p-7 shadow-[var(--shadow-soft)]">
              <div className="mb-6 max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-soft)]"><PortfolioMedia title="Find A Place Booking" url="https://www.findaplacebooking.com/" /></div>
                <p className="section-kicker mb-4">Live platform · Find A Place Booking</p>
              <h3 className="text-3xl">A reservation marketplace for independent lodging hosts.</h3>
              <p className="mt-4 max-w-3xl leading-8 text-[var(--text-soft)]">Guest search, property listings, availability calendars, reservation workflows, host dashboards and Stripe payment integration. Smaller businesses can benefit from the same building blocks without needing a marketplace of their own.</p>
              <div className="mt-5 flex flex-wrap gap-4"><a href="https://www.findaplacebooking.com/" className="btn btn-primary" target="_blank" rel="noreferrer">Visit live platform</a><Link href="/portfolio" className="btn btn-secondary">See more work</Link></div>
            </article>
            <div className="grid gap-8 lg:grid-cols-2">
              <article className="overflow-hidden rounded-[2rem] border border-[var(--border-soft)] bg-white shadow-[var(--shadow-soft)]">
                <div className="grid gap-3 p-3 sm:grid-cols-2">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-black">
                    <Image
                      src="/app-development/webvidence-promo-why-ignored.webp"
                      alt="Webvidence branded graphic about ignored website outreach messages"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-black">
                    <Image
                      src="/app-development/webvidence-promo-problem.webp"
                      alt="Webvidence graphic showing common web design outreach messages that get ignored"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                </div>
                <div className="p-7">
                  <p className="section-kicker">Webvidence</p>
                  <h3 className="mt-3 text-3xl">
                    A prospecting workflow app built around better outreach.
                  </h3>
                  <p className="mt-4 leading-7 text-[var(--text-soft)]">
                    The product combines market search, prospect evidence,
                    outreach settings, saved prospects, follow-up tracking, and
                    an app-style workflow for repeat prospecting sessions.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {["SaaS workflow", "Saved data", "Search", "Pipeline tracking"].map((tag) => (
                      <span key={tag} className="rounded-full border border-[var(--border-soft)] px-3 py-2 text-xs text-[var(--text-soft)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <article className="overflow-hidden rounded-[2rem] border border-[var(--border-soft)] bg-white shadow-[var(--shadow-soft)]">
                <div className="relative aspect-[16/10] bg-[var(--bg-alt)]">
                  <Image
                    src="/app-development/softweek-planner-dashboard.webp"
                    alt="SoftWeek Planner weekly board with saved week, children, and flexible plan controls"
                    fill
                    className="object-contain object-top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="border-t border-[var(--border-soft)] p-7">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/app-development/softweek-brand.webp"
                      alt="SoftWeek Planner logo"
                      width={88}
                      height={88}
                      className="h-16 w-16 rounded-2xl object-cover"
                    />
                    <div>
                      <p className="section-kicker">SoftWeek Planner</p>
                      <h3 className="mt-2 text-3xl">
                        Flexible weekly planning without forcing every day into a rigid box.
                      </h3>
                    </div>
                  </div>
                  <p className="mt-5 leading-7 text-[var(--text-soft)]">
                    SoftWeek is built around movable plans, saved weeks, child
                    views, completion and skip states, and a calmer weekly
                    workflow that can change when real life changes.
                  </p>

                  <video
                    src="/app-development/softweek-demo.mp4"
                    poster="/app-development/softweek-demo-poster.jpg"
                    controls
                    playsInline
                    preload="none"
                    className="mt-6 aspect-video w-full rounded-[1.5rem] border border-[var(--border-soft)] bg-black object-cover"
                  />

                  <a
                    href="https://softweekplanner.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex text-sm font-medium text-[var(--text-main)]"
                  >
                    Visit SoftWeek Planner →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[var(--bg-alt)] px-6 py-24 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="section-kicker mb-4">FAQ</p>
              <h2 className="text-4xl leading-tight md:text-5xl">
                App development without pretending every project is the same.
              </h2>
            </div>

            <div className="space-y-5">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-[1.75rem] border border-[var(--border-soft)] bg-white p-6"
                >
                  <h3 className="text-xl">{faq.question}</h3>
                  <p className="mt-3 leading-7 text-[var(--text-soft)]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-[var(--text-main)] px-6 py-12 text-white md:px-10 md:py-16">
            <p className="text-sm text-white/60">Have an app idea?</p>
            <h2 className="mt-5 max-w-3xl text-4xl leading-tight md:text-6xl">
              Tell me what the user needs to do and what is getting in the way now.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              You do not need a technical spec to start. Explain the problem,
              the users, and the workflow. We can figure out the first useful
              version from there.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={PHONE_TEXT_URL} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
                Text {PHONE_DASHED}
              </a>
              <a href={PHONE_CALL_URL} className="text-sm text-white/70 self-center">
                Call {PHONE_DASHED} →
              </a>
            </div>
          </div>
        </section>
      <EditorialLinks cases={["find-a-place-booking","webvidence","hometown-card-shop"]} guides={[]} heading="Case studies in web application development" />
      </main>
      <Footer />
    </>
  );
}
