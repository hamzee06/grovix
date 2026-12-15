import type { Faq, Founder, Project, Testimonial } from "@/types";

export const whyPoints = [
  {
    title: "Strategy First",
    text: "We understand the business before recommending solutions.",
  },
  {
    title: "One Growth Partner",
    text: "Technology, marketing, and business development under one roof.",
  },
  {
    title: "Creative Execution",
    text: "We combine creativity with practical execution.",
  },
  {
    title: "Business-Focused Thinking",
    text: "Our focus is on helping businesses achieve meaningful outcomes.",
  },
  {
    title: "Transparent Communication",
    text: "Clear communication and collaborative working relationships.",
  },
  {
    title: "Long-Term Partnerships",
    text: "We aim to build relationships that support continuous growth.",
  },
];

export const processSteps = [
  {
    n: "01",
    title: "DISCOVER",
    text: "Understand the client's business, audience, objectives, and challenges.",
  },
  {
    n: "02",
    title: "STRATEGIZE",
    text: "Develop a tailored strategy and execution roadmap.",
  },
  {
    n: "03",
    title: "EXECUTE",
    text: "Design, develop, launch, and implement the agreed solutions.",
  },
  {
    n: "04",
    title: "GROW",
    text: "Monitor performance, optimize results, and identify further opportunities.",
  },
];

/**
 * PORTFOLIO — add a project by appending an object here (see the Project type).
 * Entries with kind: "client" are real work. Entries with kind: "concept" are labelled as
 * illustrative concepts on the site. Omit `image` to show a generated mockup instead.
 */
export const projects: Project[] = [
  {
    id: "Oms", // unique, no spaces
    name: "Oms", // project name
    industry: "Accounting & Professional Services",
    services: ["Website Development"],
    description: "A web platform built for BNW Chartered Accountants, giving the firm a professional online presence for its clients.",
    kind: "client", // 'client' removes the "Concept project" badge
    mockup: "agency",
    url: "https://oms.bnwaccountants.co.uk/", // optional live link
  },
  {
    id: "MZCleaners", // unique, no spaces
    name: "MZ Cleaners", // project name
    industry: "Cleaning Services", // industry or sector
    services: ["SEO", "Business Development"], // services provided
    description: "Search and paid-social marketing for a Manchester residential and commercial cleaning company, helping its services and local areas get found online.",
    kind: "client", // 'client' removes the "Concept project" badge
    mockup: "local",
    image: "/mzcleaners.webp", // screenshot, see step 2
    url: "https://mzcleaners.co.uk/", // optional live link
  },
  {
    id: "MZWorks", // unique, no spaces
    name: "MZ Works", // project name
    industry: "Property Maintenance & Trades",
    services: ["SEO", "Business Development"],
    description: "Search and paid-social marketing for a Manchester multi-trade property maintenance contractor, helping its trade services and coverage areas get found online.",
    kind: "client", // 'client' removes the "Concept project" badge
    mockup: "local",
    image: "/mzworks.webp", // screenshot, see step 2
    url: "https://www.mzworks.co.uk/", // optional live link
  },
  {
    id: "oxyphi",
    name: "OxyPhi",
    industry: "Technology & Digital Services",
    services: ["Website Development"],
    description:
      "A website for OxyPhi, a New York-based company offering digital marketing, website development and blockchain development services.",
    kind: "client",
    mockup: "agency",
    image: "/oxyphi.webp", // screenshot, see step 2
    url: "https://oxyphi.com/", // optional live link
  },
  {
    id: "MyFineTutors",
    name: "My Fine Tutors",
    industry: "Education & Online Tutoring",
    services: ["Website Development"],
    description: "A website for My Fine Tutors, a UK online tuition provider offering one-to-one and small-group lessons from Key Stage 1 to A-Levels, with course pages and a clear path to book a free taster session.",
    kind: "client",
    mockup: "agency",
    image: "/myfinetutors.webp",
    url: "https://myfinetutors.com/",
  },
  {
    id: "TheTrinketBloom", // unique, no spaces
    name: "The Trinket Bloom", // project name
    industry: "E-commerce",
    services: ["SEO", "Website Development"],
    description: "An online store for handmade resin jewellery, designed to present the products clearly and be found through search.",
    kind: "client", // 'client' removes the "Concept project" badge
    mockup: "store",
    image: "/work3.webp", // screenshot, see step 2
    url: "https://thetrinketbloom.shop/", // optional live link
  },
  {
    id: "MariamCrockery",
    name: "Mariam Crockery & Electronics",
    industry: "E-commerce & Homeware",
    services: ["Website Development"],
    description: "An online store for crockery, kitchenware, copper products, and Multani blue pottery, with local delivery and nationwide shipping.",
    kind: "client",
    mockup: "store",
    image: "/mariamcrockery.webp",
    url: "https://mariamcrockery.vercel.app/",
  },
  
];

/** FOUNDERS — placeholders. Replace with real names, roles, bios, photos (/public/team/*.jpg) and LinkedIn URLs. */
export const founders: Founder[] = [
  {
    name: "MUHAMMAD HAMZA RAFI",
    github: "https://github.com/hamzee06/",
    linkedin: "https://www.linkedin.com/in/hamzaarafii/",
    image: "/team/hamza.jpg",
  },
  {
    name: "SAMEER ALI",
    github: "https://github.com/SameerAli321",
    linkedin: "https://www.linkedin.com/in/sameer-ali-859705285/",
    image: "/team/placeholder.jpg"
  },
  {
    name: "SAMEER AHMED",
    github: "https://github.com/sameer-ahmed123/",
    linkedin: "https://www.linkedin.com/in/sameer-ahmed-b5253a286/",
    image: "/team/sameer.png"
  },
];

/** TESTIMONIALS — leave empty until genuine, permitted client feedback exists. The section shows an honest empty state. */
export const testimonials: Testimonial[] = [];

export const faqs: Faq[] = [
  {
    q: "What services does VIXROG offer?",
    a: "We offer website design and development, SEO, social media marketing, Meta Ads (Facebook and Instagram advertising), business development, AI automation and n8n workflow automation, and digital strategy and consulting — so one team can support your whole digital presence.",
  },
  {
    q: "How does your project process work?",
    a: "We work in four steps: Discover (understand your business, audience and goals), Strategize (shape a tailored roadmap), Execute (design, build, launch and implement), and Grow (monitor performance and optimize). You are kept informed at each stage.",
  },
  {
    q: "How much does a website cost?",
    a: "It depends on scope — the number of pages, the functionality needed (for example e-commerce or custom features), content and integrations. We don’t believe in one-size-fits-all pricing, so we review your requirements and send a clear, tailored proposal.",
  },
  {
    q: "How long does website development take?",
    a: "Timelines vary with complexity and how quickly content and feedback are shared. A focused landing page is typically much quicker than a custom web application. We agree on a realistic timeline with you before work begins.",
  },
  {
    q: "Do you provide ongoing SEO services?",
    a: "Yes. SEO is a continuous effort, so alongside one-off audits and technical fixes we can provide ongoing optimization, content guidance and reporting. We don’t promise specific rankings — search engines make that decision — but we focus on sound, sustainable practices.",
  },
  {
    q: "Can we hire you for an individual service?",
    a: "Absolutely. You can work with us on a single service or combine several. Many clients start with one area and expand as their needs grow.",
  },
  {
    q: "Do you manage Facebook and Instagram advertising?",
    a: "Yes. We plan, launch, manage and optimize Meta Ads campaigns across Facebook and Instagram, including lead generation and retargeting. Results depend on many factors, so we focus on testing, measuring and improving over time.",
  },
  {
    q: "What is AI automation and n8n workflow automation?",
    a: "It means connecting the tools your business already uses so routine work, such as capturing inquiries, sending follow-ups and building reports, happens automatically. n8n is a workflow automation platform we use to build these workflows. A person stays in control of anything important.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We work with businesses in Pakistan and internationally, and collaborate remotely using clear communication and agreed working hours for calls and updates.",
  },
  {
    q: "How can we get started?",
    a: "Fill in the inquiry form below or message us directly. Tell us about your business and goals, and we’ll get back to you to discuss the best next step.",
  },
];

export const serviceOptions = [
  "AI Website Audit",
  "Website Development",
  "SEO",
  "Social Media Marketing",
  "Meta Ads",
  "Business Development",
  "AI Automation",
  "Digital Strategy",
  "Multiple Services",
  "Other",
];

/** Editable budget ranges (currency-neutral — change labels freely). */
export const budgetOptions = [
  "Less than 1,000",
  "1,000 - 3,000",
  "3,000 - 7,500",
  "7,500 - 15,000",
  "15,000+",
  "Not sure yet",
];
