"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const highlights = [
  "Custom web apps and SaaS-style products",
  "Application flows and intake systems",
  "Admin dashboards and staff portals",
  "Booking logic, customer tools, and internal workflows",
];

export default function CustomSystemsPreview() {
  return (
    <section className="py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end"
        >
          <div>
            <p className="section-kicker mb-4">App development & custom systems</p>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-6xl">
              I build the app, dashboard, or workflow behind the website too.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-[var(--text-soft)]">
              Find A Place Booking is a live example of a full reservation platform.
              Webvidence, SoftWeek and Clark Transportation show other ways custom
              software can simplify everyday business work. Start with the
              problem you need solved, not a long list of features.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-14 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]"
        >
          <div className="overflow-hidden rounded-[2.25rem] border border-[var(--border-soft)] bg-white shadow-[var(--shadow-soft)]">
            <div className="grid gap-4 p-6 md:grid-cols-3">
              <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--bg-alt)] p-5">
                <p className="text-xs text-[var(--text-soft)]">SaaS proof</p>
                <h3 className="mt-3 text-2xl">Webvidence</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-soft)]">
                  Prospecting workflow, evidence-backed outreach, pipeline
                  tracking, settings, and repeat-use product logic.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--bg-alt)] p-5">
                <p className="text-xs text-[var(--text-soft)]">Booking marketplace</p>
                <h3 className="mt-3 text-2xl">Find A Place Booking</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-soft)]">
                  Guest search, availability calendars, host accounts, reservations and payments.
                </p>
                <a href="https://www.findaplacebooking.com/" className="mt-4 inline-block text-sm underline underline-offset-4">Visit the platform →</a>
              </div>

              <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--bg-alt)] p-5">
                <p className="text-xs text-[var(--text-soft)]">Business system</p>
                <h3 className="mt-3 text-2xl">Clark Transportation</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-soft)]">
                  Recruiting flow, applications, protected admin tools, and
                  organized applicant management.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[var(--border-soft)] p-6">
              <Link href="/app-development-arkansas" className="btn btn-primary">
                See app development
              </Link>
              <Link href="/custom-business-systems" className="btn btn-secondary">
                See business systems
              </Link>
            </div>
          </div>

          <div className="grid gap-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] border border-[var(--border-soft)] bg-white px-5 py-4 text-sm text-[var(--text-soft)] shadow-[var(--shadow-soft)]"
              >
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
