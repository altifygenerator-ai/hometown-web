import Link from "next/link";
const tiers = [
  { name: "Basic small-business website", price: "$200", desc: "A simple professional site for a business that needs to get online.", features: ["Mobile-friendly page", "Basic SEO", "Service and contact information"] },
  { name: "Multi-page website + local SEO", price: "$500", desc: "For businesses with several services or locations.", features: ["Dedicated service pages", "Local search structure", "Quote or contact flow"] },
  { name: "Direct-booking website", price: "$750", desc: "For cabins, rentals and businesses that take reservations.", features: ["Property or service pages", "Booking setup or integration", "Availability and inquiry flow"] },
  { name: "E-commerce website", price: "$1,000", desc: "An online shop built around your products and customers.", features: ["Product catalog", "Cart and checkout", "Payment integration"] },
  { name: "Custom business management system", price: "$1,500", desc: "A focused tool that helps you run the business.", features: ["Dashboard or portal", "Forms and saved data", "Workflow built around your needs"] },
  { name: "Custom platform or SaaS app", price: "$3,000+", desc: "A scoped first version of a larger application or marketplace.", features: ["Accounts and workflows", "Custom functionality", "Staged development"] },
];
export default function PricingSection() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-kicker mb-4">Starting prices</p>
        <h2 className="max-w-3xl text-3xl leading-tight md:text-5xl">Start with what your business actually needs.</h2>
        <p className="mt-5 max-w-3xl leading-8 text-[var(--text-soft)]">You can start small and add to your site as your business grows. These are starting build prices, not fixed quotes for every project. Hosting, maintenance, third-party fees and additional features are discussed separately before work begins.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map(tier => (
            <article key={tier.name} className="flex flex-col rounded-[2rem] border border-[var(--border-soft)] bg-[var(--bg-card)] p-6">
              <h3 className="text-xl">{tier.name}</h3>
              <p className="mt-3 text-3xl"><span className="mr-2 text-sm text-[var(--text-soft)]">From</span>{tier.price}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">{tier.desc}</p>
              <ul className="mt-5 flex-1 space-y-2 border-t border-[var(--border-soft)] pt-4 text-sm text-[var(--text-soft)]">{tier.features.map(feature => <li key={feature}>• {feature}</li>)}</ul>
              <Link href="/free-preview" className="btn btn-secondary mt-6">Discuss your project</Link>
            </article>
          ))}
        </div>
        <p className="mt-7 text-sm leading-7 text-[var(--text-soft)]">Not sure which option fits? Tell me what you do and what you need. I won’t push a bigger build if a smaller one will do the job.</p>
      </div>
    </section>
  );
}
