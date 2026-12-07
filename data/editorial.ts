export const caseStudies = [
  {
    "slug": "find-a-place-booking",
    "name": "Find A Place Booking",
    "kind": "Independent platform",
    "url": "https://www.findaplacebooking.com/",
    "title": "Find A Place Booking: custom vacation rental marketplace",
    "intro": "Independent lodging hosts need a way to show properties, manage availability and accept reservations without building separate tools for every step. Find A Place Booking brings those pieces together in one public marketplace.",
    "challenge": "A rental listing by itself is not a reservation system. A host needs control over property information and availability, and a guest needs to understand the stay and booking terms before making a payment.",
    "build": [
      "Searchable stays and detailed property pages for guests.",
      "Host-side property management, availability calendars and reservation workflows.",
      "Stripe Connect payment integration and calendar synchronization using supported iCal feeds."
    ],
    "decision": "The platform separates guest discovery from host operations. Availability and reservations are handled as application data, not as static website copy. Calendar integrations support existing booking workflows; iCal is not an instantaneous guarantee against conflicts.",
    "lesson": "A single cabin owner does not need an entire marketplace. A branded property site with an existing booking provider or a carefully scoped direct-booking integration can be enough. Start with how rates, dates and cancellations are managed today.",
    "service": "/custom-business-systems",
    "serviceLabel": "Custom booking systems",
    "related": "/vacation-rental-websites"
  },
  {
    "slug": "mayos-home-remodeling",
    "name": "Mayo’s Home Remodeling",
    "kind": "Client website · Hot Springs",
    "url": "https://www.mayosconstruction.com/",
    "title": "Mayo’s Home Remodeling: Hot Springs contractor website",
    "intro": "A homeowner looking for remodeling work needs to know which services are available, see the work and contact the contractor without sorting through social posts. Mayo’s site puts that information in one place.",
    "challenge": "Remodeling, repairs, flooring and other services need distinct descriptions, while a customer on a phone needs a simple way to request a quote.",
    "build": [
      "Dedicated service and location pages for the business.",
      "Project photos and clear navigation to its gallery.",
      "Prominent call and quote actions on desktop and mobile."
    ],
    "decision": "The site leads with the type of work and the market served. Service-specific pages explain the job instead of requiring a prospective customer to interpret a general construction pitch. The quote path remains visible from the homepage.",
    "lesson": "A local contractor can start with a small site, real job photos and a reliable contact form. Add individual service pages when they explain meaningful differences in work rather than repeating the same text with a different town name.",
    "service": "/contractor-websites",
    "serviceLabel": "Contractor website design",
    "related": "/locations/hot-springs-ar"
  },
  {
    "slug": "at-living-water-cabins",
    "name": "At Living Water Cabins",
    "kind": "Client website · cabin rentals",
    "url": "https://atlivingwatercabins.com/",
    "title": "At Living Water Cabins: a direct-booking cabin website",
    "intro": "Four creekside cabins near Glenwood need more than a list of rooms. The website gives guests a way to explore the property and reach a direct booking path under the rental’s own brand.",
    "challenge": "Guests want photos, cabin details, amenities, policies and nearby things to do before committing to a stay. Owners need those answers organized around the actual booking process.",
    "build": [
      "Photo-led cabin pages and property information.",
      "Amenities, policies and local activities organized in the navigation.",
      "Direct booking integration with the property’s OwnerRez setup."
    ],
    "decision": "Keep the website responsible for explaining the experience and use the reservation system for availability and booking. This avoids reimplementing an existing booking engine when an integration meets the business need.",
    "lesson": "If you already have a property management or booking system, first check whether it supports hosted booking links, widgets or an approved integration. A custom calendar is not always the most economical option.",
    "service": "/vacation-rental-websites",
    "serviceLabel": "Vacation rental website design",
    "related": "/hot-springs-vacation-rental-websites"
  },
  {
    "slug": "red-dirt-property-services",
    "name": "Red Dirt Property Services",
    "kind": "Own business website",
    "url": "https://www.reddirtpropertyservicesar.com/",
    "title": "Red Dirt Property Services: local service website and quote flow",
    "intro": "As a property-services business owner, I need inquiries that include enough information to estimate work. Red Dirt’s site is built around the jobs we actually handle, from junk removal to property cleanup.",
    "challenge": "A photo of a pile of junk, the job location and the type of work can matter more than a long contact form. Customers should understand the services and contact options without guessing whether we cover their area.",
    "build": [
      "Dedicated service pages and location information.",
      "A homepage estimate form with job type and property details.",
      "Phone and text options, project photos and service descriptions."
    ],
    "decision": "The quote form captures useful project context while phone and text remain available. Service pages distinguish different kinds of work so a junk hauling inquiry is not treated like an excavation estimate.",
    "lesson": "For a field-service company, prioritize the inquiry path and actual proof of work. Track completed form submissions separately from call-button clicks; neither a visitor nor a click is automatically a booked job.",
    "service": "/contractor-websites",
    "serviceLabel": "Websites for service businesses",
    "related": "/local-seo-arkansas"
  },
  {
    "slug": "lyn-and-lilis-tidy-house",
    "name": "Lyn & Lili’s Tidy House",
    "kind": "Family business website",
    "url": "https://www.lynandlilistidyhouse.com/",
    "title": "Lyn & Lili’s Tidy House: cleaning website and quote requests",
    "intro": "Cleaning customers often need to compare a recurring clean, deep clean or rental turnover before asking for a quote. Our family business website makes those options easier to understand.",
    "challenge": "Cleaning prices depend on the home, condition and work requested. A customer needs enough information to understand the service without mistaking a starting price for a firm estimate.",
    "build": [
      "Service-specific pages for residential and rental cleaning.",
      "Starting-price information and a quote request path.",
      "Service-area content and visible phone and text contact options."
    ],
    "decision": "Use starting prices where appropriate, then gather the details needed for a personalized flat-rate quote. Make the differences between cleaning types explicit rather than presenting a generic cleaning offer.",
    "lesson": "A cleaning business should explain what is included, where it travels and how to request a quote. Real customer experience and clear expectations are more valuable than a collection of near-identical city pages.",
    "service": "/contractor-websites",
    "serviceLabel": "Local service business websites",
    "related": "/locations/hot-springs-ar"
  },
  {
    "slug": "natural-state-tourism-project",
    "name": "Natural State Tourism Project",
    "kind": "Independent tourism network",
    "url": "https://www.naturalstatetourismproject.org/",
    "title": "Natural State Tourism Project: an Arkansas destination guide network",
    "intro": "The Natural State Tourism Project organizes regional travel information and local businesses across separate Arkansas destination guides. Each guide has its own audience and local context.",
    "challenge": "A visitor looking for a restaurant, event or cabin should not have to search scattered social posts and unrelated directories. A regional network also needs a consistent way to connect local discovery with business listings.",
    "build": [
      "Destination guides covering Hot Springs, Glenwood, Mount Ida, Murfreesboro and Amity.",
      "Local business, event, lodging and visitor information organized by topic.",
      "A central project website with a network overview and featured placement options."
    ],
    "decision": "Keep the individual destinations useful in their own right. Cross-link when it helps a visitor plan a trip, not merely to manufacture backlinks. Distinguish paid placements from editorial recommendations.",
    "lesson": "Tourism websites need current, locally grounded information and meaningful navigation. A destination page earns its place by helping someone decide what to do, where to go or where to stay.",
    "service": "/local-seo-arkansas",
    "serviceLabel": "Local SEO and content structure",
    "related": "/vacation-rental-websites"
  },
  {
    "slug": "hometown-card-shop",
    "name": "Hometown Card Shop",
    "kind": "Independent e-commerce marketplace",
    "url": "https://www.hometowncardshop.com/",
    "title": "Hometown Card Shop: multi-seller e-commerce development",
    "intro": "Hometown Card Shop brings a small card-store feel to an online catalog. The store combines its own inventory with approved independent sellers, making search and seller information important parts of the buying experience.",
    "challenge": "A catalog with thousands of individual listings cannot rely on a few static product pages. Shoppers need to find specific cards and understand who is selling them and how shipping works.",
    "build": [
      "Product search and category browsing.",
      "Independent seller storefronts and seller-specific shipping information.",
      "Shopping cart, checkout and payment integration."
    ],
    "decision": "Keep the storefront easy to browse while accounting for differences between individual sellers. The catalog and commerce logic are separate from the public design so inventory can grow without manually rebuilding pages.",
    "lesson": "A single small shop may only need a catalog and checkout. Multi-seller permissions, payouts and inventory integrations are separate requirements that should be scoped before quoting a marketplace.",
    "service": "/app-development-arkansas",
    "serviceLabel": "Custom web application development",
    "related": "/services#pricing"
  },
  {
    "slug": "webvidence",
    "name": "Webvidence",
    "kind": "Independent SaaS application",
    "url": "https://webvidence.app/",
    "title": "Webvidence: a prospecting and website-audit workflow app",
    "intro": "Webvidence is a product built for freelance developers who need a repeatable way to find businesses, review public website evidence and organize follow-up work.",
    "challenge": "Researching a business, checking a site and keeping follow-up notes in separate tools makes it difficult to repeat the process consistently.",
    "build": [
      "Market and business search with website evidence checks.",
      "Saved prospects, opportunity information and follow-up workflows.",
      "A public product website and account-based workspace."
    ],
    "decision": "The workflow is organized around useful evidence and deliberate outreach rather than automatically sending mass emails. The application remembers work so users can return to an active prospecting session.",
    "lesson": "For a small business tool, define the repeated task first. A useful dashboard needs clear statuses, saved records and a next step; the software does not need to automate every decision.",
    "service": "/app-development-arkansas",
    "serviceLabel": "Web apps and SaaS development",
    "related": "/custom-business-systems"
  }
];
export const buyerGuides = [
  {
    "slug": "small-business-website-cost-arkansas",
    "title": "How much does a small business website cost in Arkansas?",
    "intro": "The right budget depends on what customers need to do on your site. Hometown’s starting prices give you a practical baseline, not a fixed quote for every business.",
    "sections": [
      [
        "What a basic $200 website covers",
        "A simple mobile-friendly business page with services, contact information and basic SEO can be enough for a new business. Bring your logo, contact details and a few real photos. Extra pages, integrations, hosting and ongoing maintenance are scoped separately."
      ],
      [
        "When to budget $500 or more",
        "If you offer several distinct services or serve different markets, a multi-page website with local SEO structure starts at $500. Separate pages should help a customer understand a service; avoid paying for dozens of interchangeable location pages."
      ],
      [
        "Booking, online shops and software",
        "Direct-booking websites start at $750, e-commerce at $1,000, custom management systems at $1,500 and scoped platform or SaaS projects at $3,000. Existing booking-provider fees, payment processing and custom features may change the quote."
      ],
      [
        "What to ask before paying",
        "Ask who owns the domain, what hosting costs, whether you can update content, how quote requests reach you, what happens if you stop paying and how redirects are handled if replacing a site. Request a written scope and a working preview."
      ]
    ],
    "service": "/services#pricing",
    "serviceLabel": "See all starting prices",
    "cases": [
      "mayos-home-remodeling",
      "lyn-and-lilis-tidy-house"
    ]
  },
  {
    "slug": "contractor-website-cost-and-checklist",
    "title": "What should a contractor website include, and what does it cost?",
    "intro": "You do not need a complicated site to start getting useful inquiries. The first priority is making it clear what work you do, where you travel and how someone can request an estimate.",
    "sections": [
      [
        "Choose pages around the work you want",
        "A handyman offering a handful of services may only need one good page. A remodeling or excavation business benefits from dedicated pages explaining each major service, what affects the quote and examples of completed work."
      ],
      [
        "Use real project photos and useful quote fields",
        "Show completed jobs and, where appropriate, before-and-after photos. Ask for a name, contact details, job location and a description. Leave room for photos by form or text if they help you estimate. Never promise a fixed price without the required details."
      ],
      [
        "Pricing and ongoing costs",
        "Hometown’s basic sites start at $200 and multi-page local SEO builds start at $500. Hosting, domain renewal, maintenance, additional content and integrations should be discussed separately. A website does not guarantee a particular number of calls."
      ],
      [
        "Check whether it works",
        "Test the site on a phone, call and text links, quote confirmation, email delivery and the Google Business Profile website link. Track real inquiries and booked jobs separately so you know whether the website is helping."
      ]
    ],
    "service": "/contractor-websites",
    "serviceLabel": "Contractor website services",
    "cases": [
      "mayos-home-remodeling",
      "red-dirt-property-services"
    ]
  },
  {
    "slug": "direct-booking-website-for-cabins",
    "title": "How to set up a direct-booking website for a cabin or vacation rental",
    "intro": "A direct-booking website can give a rental its own identity and a convenient booking path. You do not have to abandon Airbnb or Vrbo to have one.",
    "sections": [
      [
        "Decide where availability lives",
        "Start with your current reservation system. If it already supports direct bookings, an approved integration or hosted booking link can avoid building a second calendar. A simple inquiry form may suit a property that accepts bookings manually."
      ],
      [
        "Understand calendar synchronization",
        "iCal feeds generally share blocked dates, not every reservation detail or rate. They can refresh on a delay. Use a reliable source of truth for availability, and test how a booking or cancellation appears in each connected channel."
      ],
      [
        "Make the guest’s decision easier",
        "Show property photos, bedrooms, amenities, pet policies, check-in information, location context and full booking terms. Make availability and the total price easy to find. Clearly explain how payment and cancellation are handled."
      ],
      [
        "Budget for the appropriate build",
        "Hometown’s direct-booking websites start at $750. A custom reservation engine, multiple rental types or a full marketplace requires a separate scope. Booking service fees and payment processing are separate from website development."
      ]
    ],
    "service": "/vacation-rental-websites",
    "serviceLabel": "Vacation rental website services",
    "cases": [
      "at-living-water-cabins",
      "find-a-place-booking"
    ]
  }
];
