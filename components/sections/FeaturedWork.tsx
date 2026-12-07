import Link from "next/link";
import PortfolioMedia from "@/components/PortfolioMedia";

const projects = [
  { title: "Mayo’s Home Remodeling", label: "Client website · Hot Springs", description: "A contractor website with clear services, before-and-after work and an easy way for homeowners to request a quote.", url: "https://www.mayosconstruction.com/", video: "/videos/mayos.mp4" },
  { title: "Lyn & Lili’s Tidy House", label: "Family business website", description: "A local cleaning business website with service pricing, city pages and online quote requests.", url: "https://www.lynandlilistidyhouse.com/", image: "/lynnlilis.png", video: "/videos/lynnlilisdemo.mp4" },
  { title: "Red Dirt Property Services", label: "Own business website", description: "Service-area pages, job photos and estimate requests built for a working local property services company.", url: "https://www.reddirtpropertyservicesar.com/" },
];
export default function FeaturedWork() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-kicker mb-4">Recent work</p>
        <h2 className="max-w-3xl text-4xl leading-tight md:text-6xl">Real websites for everyday businesses.</h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--text-soft)]">Contractors, cleaners, shops and rental owners need different things from a website. Here are a few examples of work you can see for yourself.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="flex flex-col overflow-hidden rounded-[1.75rem] border border-[var(--border-soft)] bg-white shadow-[var(--shadow-soft)]">
              <PortfolioMedia title={project.title} url={project.url} image={project.image} video={project.video} />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-soft)]">{project.label}</p>
                <h3 className="mt-3 text-2xl">{project.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[var(--text-soft)]">{project.description}</p>
                <a href={project.url} className="mt-5 text-sm font-medium underline underline-offset-4" target="_blank" rel="noreferrer">Visit live website ↗</a>
              </div>
            </article>
          ))}
        </div>
        <article className="mt-8 grid overflow-hidden rounded-[2rem] border border-[var(--border-soft)] bg-white shadow-[var(--shadow-soft)] lg:grid-cols-2 lg:items-center">
          <PortfolioMedia title="Find A Place Booking" url="https://www.findaplacebooking.com/" />
          <div className="p-7 md:p-9">
            <p className="section-kicker mb-4">Featured platform · independent product</p>
            <h3 className="text-3xl md:text-4xl">Find A Place Booking</h3>
            <p className="mt-4 leading-8 text-[var(--text-soft)]">A live vacation rental marketplace with guest search, property listings, reservations, availability calendars, host dashboards and Stripe payments. If your business needs a booking calendar, payment system or customer portal, I can build just the parts you need.</p>
            <p className="mt-4 text-sm font-medium">You do not need a platform this size to work with me. Simple websites still start at $200.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://www.findaplacebooking.com/" className="btn btn-primary" target="_blank" rel="noreferrer">Visit live platform</a>
              <Link href="/custom-business-systems" className="btn btn-secondary">Explore custom systems</Link>
            </div>
          </div>
        </article>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/portfolio" className="btn btn-secondary">See all projects</Link>
          <Link href="/free-preview" className="btn btn-primary">Get a free website preview</Link>
        </div>
      </div>
    </section>
  );
}
