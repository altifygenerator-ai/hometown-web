"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const cards = [
  {
    kicker: "Search",
    title: "Local SEO",
    text: "Service pages, location structure, Google Business Profile support, technical cleanup, and content built around the searches that matter.",
    href: "/local-seo-arkansas",
  },
  {
    kicker: "Paid search",
    title: "Google Ads",
    text: "Search campaigns, keyword and location targeting, landing pages, conversion tracking, search-term cleanup, and practical budget management.",
    href: "/google-ads-management-arkansas",
  },
  {
    kicker: "Social",
    title: "Social Media Marketing",
    text: "Local business posts, content planning, ad creative, Facebook and Instagram campaigns, and a more consistent online presence.",
    href: "/social-media-marketing-arkansas",
  },
];

export default function MarketingPreview() {
  return (
    <section className="bg-[var(--bg-alt)] py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"
        >
          <div>
            <p className="section-kicker mb-4">Marketing that connects to the site</p>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-6xl">
              A good website helps more when the right people actually see it.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
            Hometown can also help with the traffic side: local search, Google
            Ads, social media content, and paid social. The point is not to sell
            a giant agency package. It is to make the website, message, ad, and
            follow-up path work together.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 38 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-14 grid gap-5 md:grid-cols-3"
        >
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-[1.75rem] border border-[var(--border-soft)] bg-white p-6 shadow-[var(--shadow-soft)] transition hover:-translate-y-1"
            >
              <p className="section-kicker">{card.kicker}</p>
              <h3 className="mt-4 text-2xl">{card.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                {card.text}
              </p>
              <span className="mt-6 inline-flex text-sm font-medium text-[var(--text-main)]">
                Learn more →
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
