export interface CompetitorComparison {
  slug: string;
  competitor: string;
  competitorPrice: string;
  annualSavings: string;
  title: string;
  metaDescription: string;
  headline: string;
  subheadline: string;
  painPoints: string[];
  rows: { feature: string; starpulse: string; competitor: string }[];
}

export interface IndustryPage {
  slug: string;
  name: string;
  plural: string;
  title: string;
  metaDescription: string;
  headline: string;
  subheadline: string;
  sampleReview: string;
  sampleSms: string;
  whyReviewsMatter: string[];
}

export const COMPETITORS: CompetitorComparison[] = [
  {
    slug: "podium-alternative",
    competitor: "Podium",
    competitorPrice: "$399+/mo",
    annualSavings: "$4,440/year",
    title: "Best Podium Alternative ($29/mo vs $399/mo) — No 12-Month Contract",
    metaDescription:
      "Tired of paying Podium $399+/month with a 12-month lock-in? Switch to StarPulse for $29/mo: 1-tap Google review links, QR cards, AI review replies & website widgets.",
    headline: "The $29/mo Podium Alternative Without the 12-Month Contract",
    subheadline:
      "Get 1-tap Google review links, crew QR cards, smart negative-feedback routing, and Gemini AI review replies—for 92% less than Podium.",
    painPoints: [
      "Podium starts around $399/month and locks small businesses into 12-month contracts",
      "You pay for bloated enterprise features you never open just to collect Google reviews",
      "StarPulse gives you the exact review-getting & AI-reply engine for $29/mo, cancel anytime",
    ],
    rows: [
      { feature: "Monthly Price", starpulse: "$29 / mo", competitor: "$399+ / mo" },
      { feature: "Long-Term Contract", starpulse: "None (Cancel Anytime)", competitor: "12-Month Lock-In" },
      { feature: "1-Tap Google Review Funnel", starpulse: "Included", competitor: "Included" },
      { feature: "Printable Crew QR Cards", starpulse: "Included", competitor: "Add-on / Manual" },
      { feature: "Gemini AI SEO Review Replies", starpulse: "Unlimited", competitor: "Higher Tier" },
      { feature: "Embeddable 5-Star Site Widget", starpulse: "Included", competitor: "Included" },
    ],
  },
  {
    slug: "birdeye-alternative",
    competitor: "Birdeye",
    competitorPrice: "$299+/mo",
    annualSavings: "$3,240/year",
    title: "Best Birdeye Alternative ($29/mo vs $299/mo) for Local Businesses",
    metaDescription:
      "Looking for an affordable Birdeye alternative? StarPulse gives you Google review links, QR codes, AI review replies & widgets for $29/mo flat.",
    headline: "Switch From Birdeye ($299/mo) to StarPulse ($29/mo)",
    subheadline:
      "Stop paying enterprise agency pricing for Google reviews. Launch your 1-tap review funnel and AI reply engine in 2 minutes.",
    painPoints: [
      "Birdeye plans routinely run $299–$399/mo per location with annual commitments",
      "Complex setup calls and bloated dashboards slow down busy owners",
      "StarPulse launches in 2 minutes with zero onboarding calls and flat $29/mo pricing",
    ],
    rows: [
      { feature: "Monthly Price", starpulse: "$29 / mo", competitor: "$299+ / mo" },
      { feature: "Setup Time", starpulse: "2 Minutes Self-Serve", competitor: "Sales Demo Required" },
      { feature: "Smart 4–5★ Routing Funnel", starpulse: "Included", competitor: "Included" },
      { feature: "AI Local-SEO Review Replies", starpulse: "Included", competitor: "Paid Add-On" },
      { feature: "QR Code Print Generator", starpulse: "Included", competitor: "Limited" },
    ],
  },
  {
    slug: "nicejob-alternative",
    competitor: "NiceJob",
    competitorPrice: "$75–$125/mo",
    annualSavings: "$552–$1,152/year",
    title: "Best NiceJob Alternative ($29/mo) — Reviews, QR Cards & AI Replies",
    metaDescription:
      "Get everything you love about NiceJob—plus Gemini AI review replies and printable crew QR cards—for $29/mo flat instead of $75–$125/mo.",
    headline: "A Faster, Smarter NiceJob Alternative at $29/mo",
    subheadline:
      "Why pay $75–$125/mo as your customer list grows? StarPulse keeps your pricing flat at $29/mo with built-in AI review replies and instant QR cards.",
    painPoints: [
      "NiceJob pricing climbs quickly as your active customer count grows",
      "StarPulse includes flat pricing, instant QR print kits, and Gemini AI Local SEO replies",
    ],
    rows: [
      { feature: "Monthly Price", starpulse: "$29 / mo flat", competitor: "$75–$125+ / mo" },
      { feature: "AI Google Review Replies", starpulse: "Included (Gemini AI)", competitor: "Limited" },
      { feature: "1-Tap Review Link & Funnel", starpulse: "Included", competitor: "Included" },
      { feature: "Website Review Badge Widget", starpulse: "Included", competitor: "Included" },
    ],
  },
];

export const INDUSTRIES: IndustryPage[] = [
  {
    slug: "roofing",
    name: "Roofing",
    plural: "Roofing Companies",
    title: "Google Review Software for Roofers ($29/mo) — Climb the Map Pack",
    metaDescription:
      "Help your roofing crews collect 5-star Google reviews right after final walkthroughs with 1-tap SMS links, truck QR cards, and AI review replies.",
    headline: "Turn Every Completed Roof Into a 5-Star Google Review",
    subheadline:
      "Homeowners pick the roofer in the Google Maps Top 3 with the most recent 5-star reviews. Equip every sales rep and foreman with a 1-tap review link & QR card.",
    sampleReview:
      "Mike and his crew replaced our hail-damaged roof in one day, cleaned up every nail, and walked us through the insurance paperwork. Best roofer in town!",
    sampleSms:
      "Hey [Name], thanks for trusting us with your new roof! If you're happy with the crew's work, could you tap this 10-second link to leave us a quick Google review? [Link]",
    whyReviewsMatter: [
      "Top-3 Google Maps roofers capture over 65% of storm & replacement calls",
      "Catch punch-list complaints privately before they turn into a permanent 1-star review",
      "AI replies weave in 'roof replacement' and your city keywords automatically",
    ],
  },
  {
    slug: "hvac",
    name: "HVAC",
    plural: "HVAC Contractors",
    title: "Google Review & QR Card Software for HVAC Companies ($29/mo)",
    metaDescription:
      "Get 3x more 5-star Google reviews from every AC repair and furnace install. Give every HVAC tech a 1-tap review link & QR badge for $29/mo.",
    headline: "Get 5-Star Google Reviews After Every Service Call & Install",
    subheadline:
      "Give every HVAC technician a laminated QR badge and 1-tap text link so happy homeowners leave a review before the truck pulls out of the driveway.",
    sampleReview:
      "Our AC died at 98 degrees and their tech arrived in two hours, replaced the capacitor honestly without upselling a whole new unit. Lifesavers!",
    sampleSms:
      "Hi [Name], glad we got your home cool again today! Would you mind taking 10 seconds to rate your tech here? [Link]",
    whyReviewsMatter: [
      "Emergency AC/heating callers pick the highest-rated local HVAC company in seconds",
      "Track which technicians generate the most 5-star reviews every week",
      "Respond to every review with local city + HVAC repair keywords in 1 click",
    ],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    plural: "Plumbers",
    title: "Google Review Software for Plumbers ($29/mo) — Beat Podium",
    metaDescription:
      "Collect 5-star Google reviews after every water heater install, drain clear, or leak repair with 1-tap SMS links and AI replies for $29/mo.",
    headline: "Stack 5-Star Google Reviews on Every Plumbing Dispatch",
    subheadline:
      "Stop paying Podium $399/mo. Text homeowners a 1-tap review link right when the leak is fixed and climb to #1 on Google Maps.",
    sampleReview:
      "Fast, clean, upfront pricing on our tankless water heater install. Showed up on time and left the garage spotless.",
    sampleSms:
      "Thanks for calling us today, [Name]! If our plumber took great care of you, a quick 5-star review helps our local shop huge: [Link]",
    whyReviewsMatter: [
      "Dominates high-intent 'emergency plumber near me' Google Maps searches",
      "Routes unhappy billing/scheduling feedback privately straight to the owner",
    ],
  },
  {
    slug: "dentists",
    name: "Dental",
    plural: "Dental Practices",
    title: "Google Review Software for Dentists ($29/mo vs Podium $399/mo)",
    metaDescription:
      "Fill your chairs with new local patients. Front-desk QR stands, 1-tap post-visit review links, and HIPAA-safe AI review replies for $29/mo.",
    headline: "Grow Your Dental Practice With Consistent 5-Star Google Reviews",
    subheadline:
      "Put a sleek QR stand at checkout and send a friendly 1-tap link after cleanings—without paying Podium or Birdeye $399/month.",
    sampleReview:
      "Gentlest cleaning I've ever had! The front desk made insurance super easy and Dr. Patel explained everything clearly.",
    sampleSms:
      "Thank you for visiting our office today, [Name]! If you had a great visit, we'd love a quick Google review: [Link]",
    whyReviewsMatter: [
      "New patients compare star ratings & recent reviews before ever calling a dentist",
      "AI replies stay warm, professional, and never disclose protected health info",
    ],
  },
  {
    slug: "auto-repair",
    name: "Auto Repair",
    plural: "Auto Repair Shops",
    title: "Google Review Software for Auto Repair & Body Shops ($29/mo)",
    metaDescription:
      "Build instant trust with drivers searching for an honest mechanic. Counter QR cards, 1-tap checkout links & AI review replies for $29/mo.",
    headline: "Become the Most Trusted Auto Shop in Your City",
    subheadline:
      "Drivers are terrified of getting ripped off by mechanics. Fresh 5-star reviews every week make your bays the #1 choice on Google Maps.",
    sampleReview:
      "Honest shop! Quoted half what the dealership wanted for brakes and rotors and had my truck ready before 3pm.",
    sampleSms:
      "Thanks for trusting us with your vehicle today, [Name]! Mind leaving us a quick 10-second Google review? [Link]",
    whyReviewsMatter: [
      "Outrank dealerships and national chains in 'auto repair near me' results",
      "Put a QR card on every printed invoice and service counter",
    ],
  },
  {
    slug: "restaurants",
    name: "Restaurant",
    plural: "Restaurants & Cafes",
    title: "Google Review QR Codes & AI Replies for Restaurants ($29/mo)",
    metaDescription:
      "Put scannable 5-star review QR cards on table tents and check presenters, catch bad dining experiences privately, and reply to reviews with AI.",
    headline: "Turn Happy Diners Into Daily 5-Star Google Reviews",
    subheadline:
      "Drop a printable QR code on table tents, takeout bags, and receipts—and let Gemini AI reply to every diner review in seconds.",
    sampleReview:
      "Incredible green chile cheeseburger and super friendly staff! Patio vibe was awesome—we'll definitely be back.",
    sampleSms:
      "Thanks for dining with us! Loved having you—tap here to leave a quick Google review: [Link]",
    whyReviewsMatter: [
      "Directly impacts 'best food near me' Google Maps rankings every weekend",
      "Intercept kitchen/service issues privately before they tank your star rating",
    ],
  },
  {
    slug: "med-spas",
    name: "Med Spa",
    plural: "Med Spas & Aesthetics",
    title: "Google Review Software for Med Spas ($29/mo) — Attract High-Ticket Clients",
    metaDescription:
      "Collect glowing 5-star Google reviews after Botox, laser, and facial appointments with discreet 1-tap links and AI replies for $29/mo.",
    headline: "Attract High-Ticket Med Spa Clients With 5-Star Social Proof",
    subheadline:
      "Aesthetic clients read dozens of reviews before booking. Collect fresh 5-star reviews effortlessly after every visit for $29/mo.",
    sampleReview:
      "Spotless clinic and natural-looking results. Everyone made me feel comfortable from consultation to aftercare!",
    sampleSms:
      "Thank you for visiting us today, [Name]! If you loved your experience, we'd be so grateful for a quick Google review: [Link]",
    whyReviewsMatter: [
      "One extra aesthetics package pays for 12+ months of StarPulse",
      "Embed a live 5-star review badge right next to your booking button",
    ],
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    plural: "Landscaping & Concrete Crews",
    title: "Google Review Software for Landscapers & Concrete Contractors ($29/mo)",
    metaDescription:
      "Turn every patio, xeriscape, and yard makeover into a 5-star Google review with crew QR cards and 1-tap SMS links for $29/mo.",
    headline: "Turn Every Finished Yard or Patio Into Your Next 3 Jobs",
    subheadline:
      "Send a 1-tap review link the moment your crew finishes cleanup—and showcase your 5-star reviews right on your website.",
    sampleReview:
      "Transformed our dirt backyard into an awesome xeriscape and stamped patio in 4 days. Crew was polite and left zero mess.",
    sampleSms:
      "Hey [Name], hope you're loving the new yard! If you have 10 seconds, a quick Google review helps our local crew a ton: [Link]",
    whyReviewsMatter: [
      "Builds visual & social proof for $5,000–$25,000 outdoor projects",
      "Crew QR cards work right on the job site with zero tech friction",
    ],
  },
];
