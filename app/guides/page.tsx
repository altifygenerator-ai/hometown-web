import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import Link from "next/link";
import { buyerGuides } from "@/data/editorial";
import { createPageMetadata } from "@/lib/seo";
export const metadata=createPageMetadata({title:"Small business website buyer guides",description:"Practical answers about website costs, contractor websites and direct booking for cabins and vacation rentals.",path:"/guides"});
export default function Page(){return <><Header/><main className="mx-auto max-w-5xl px-6 py-20"><p className="section-kicker mb-4">Hometown Web Services</p><h1 className="text-4xl md:text-6xl">Small business website buyer guides</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--text-soft)]">Practical answers about website costs, contractor websites and direct booking for cabins and vacation rentals.</p><div className="mt-10 grid gap-5 md:grid-cols-2">{buyerGuides.map(x=><article key={x.slug} className="rounded-2xl border border-[var(--border-soft)] bg-white p-6"><h2 className="text-2xl"><Link href={"/guides/"+x.slug} className="underline underline-offset-4">{x.title}</Link></h2><p className="mt-3 leading-7 text-[var(--text-soft)]">{x.intro}</p></article>)}</div><Link href="/free-preview" className="btn btn-primary mt-10">Discuss your project</Link></main><Footer/></>;}
