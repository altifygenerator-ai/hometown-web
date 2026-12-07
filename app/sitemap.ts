import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { caseStudies, buyerGuides } from "@/data/editorial";
const previous = new Date("2026-09-21T00:00:00-05:00");
const updated = new Date("2026-12-07T00:00:00-06:00");
const changed = new Set(["/","/services","/portfolio","/contractor-websites","/vacation-rental-websites","/hot-springs-contractor-websites","/hot-springs-vacation-rental-websites","/app-development-arkansas","/custom-business-systems","/local-seo-arkansas","/about","/locations/hot-springs-ar"]);
const core = ["/","/services","/app-development-arkansas","/custom-business-systems","/local-seo-arkansas","/google-ads-management-arkansas","/social-media-marketing-arkansas","/locations","/contractor-websites","/vacation-rental-websites","/hot-springs-contractor-websites","/hot-springs-vacation-rental-websites","/website-redesigns","/website-maintenance","/free-preview","/portfolio","/about"];
const locations = ["amity-ar","glenwood-ar","arkadelphia-ar","hot-springs-ar","malvern-ar","caddo-valley-ar","benton-ar","bryant-ar","little-rock-ar","maumelle-ar","north-little-rock-ar"].map(x=>"/locations/"+x);
const editorial = ["/case-studies","/guides",...caseStudies.map(x=>"/case-studies/"+x.slug),...buyerGuides.map(x=>"/guides/"+x.slug)];
export default function sitemap(): MetadataRoute.Sitemap { return [...core,...locations,...editorial].map(path=>({url:path==="/"?SITE_URL:SITE_URL+path,lastModified:changed.has(path)||editorial.includes(path)?updated:previous})); }
