"use client";

import Link from "next/link";
import PortfolioMedia from "@/components/PortfolioMedia";
import { PHONE_CALL_URL, PHONE_DISPLAY, PHONE_TEXT_URL } from "@/lib/site";
import { motion } from "framer-motion";

const trustItems = [
  "Free working website preview before you pay",
  "Small business websites starting at $200",
  "Based in Amity, Arkansas",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-depth px-6 py-28 md:py-32">
      <div className="pointer-events-none absolute right-[-160px] top-[-160px] h-[460px] w-[460px] rounded-full bg-[var(--accent)] opacity-[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-180px] left-[-160px] h-[420px] w-[420px] rounded-full bg-black opacity-[0.04] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="mb-5 inline-flex rounded-full border border-[var(--border-soft)] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-soft)] backdrop-blur">
              Arkansas Web Design for Small Businesses
            </p>

            <h1 className="max-w-3xl text-5xl leading-[0.95] tracking-[-0.05em] md:text-7xl">
              Affordable websites for Arkansas small businesses.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
              I'm Jake, a local business owner and developer. I build websites that make
              it easy for customers to find you, see your work, and get in touch.
              Small business websites start at $200. If you need online booking,
              payments, or a custom app, I build those too.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/free-preview" className="btn btn-primary">
                Get your free preview now
              </Link>

              <Link href="/portfolio" className="btn btn-secondary">
                See my recent work
              </Link>
              <Link href="/services#pricing" className="text-sm font-medium underline underline-offset-4">See pricing</Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--text-soft)]">
              <a
                href={PHONE_CALL_URL}
                className="transition hover:text-[var(--text-main)]"
              >
                Call {PHONE_DISPLAY}
              </a>
              <span aria-hidden="true">•</span>
              <a
                href={PHONE_TEXT_URL}
                className="transition hover:text-[var(--text-main)]"
              >
                Text for a quick question
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {trustItems.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-[var(--border-soft)] bg-white/70 px-4 py-2 text-sm text-[var(--text-soft)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 44, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2.5rem] bg-[var(--accent)] opacity-[0.07] blur-2xl" />

            <div className="relative rounded-[2.25rem] border border-[var(--border-soft)] bg-white p-3 shadow-[var(--shadow-strong)]">
              <div className="overflow-hidden rounded-[1.7rem]">
                <PortfolioMedia title="At Living Water Cabins" url="https://atlivingwatercabins.com/" image="/og-image.png" video="/videos/newatlivingwaterfinished.mp4" eager />
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-soft)]">Live client website · At Living Water Cabins</p>
                  <h2 className="mt-2 text-2xl leading-tight">See the kind of site I can build for you.</h2>
                  <a href="https://atlivingwatercabins.com/" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm underline underline-offset-4">Visit the live site ↗</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-20 grid gap-4 md:grid-cols-3"
        >
          {[
            {
              title: "Websites that help people act",
              text: "Contractors, cleaners, restaurants, rentals, shops, and service businesses built around calls, quote requests, bookings, and trust.",
            },
            {
              title: "Apps and business systems",
              text: "Web apps, SaaS products, dashboards, booking flows, portals, and internal tools when the business needs real functionality.",
            },
            {
              title: "Marketing that connects to the site",
              text: "Local SEO, Google Ads, social content, and paid social work best when the website and campaign are built to support each other.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="premium-shell rounded-[1.5rem] p-6"
            >
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                {item.text}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
