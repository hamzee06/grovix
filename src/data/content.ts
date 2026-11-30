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
 * The entries below are CONCEPT projects (illustrative demonstrations, not client work)
 * and are labelled as such on the site. Switch `kind` to 'client' only for real work.
 */
export const projects: Project[] = [
  {
    id: "MZCleaners", // unique, no spaces
    name: "MZ Cleaners", // project name
    industry: "Cleaning Services", // industry or sector
    services: ["SEO", "Meta Ads"],
    description: "One or two sentences about what you built and for whom.",
    kind: "client", // 'client' removes the "Concept project" badge
    mockup: "store", // only used if there is no image
    image: "/public/mzcleaners.png", // screenshot, see step 2
    url: "https://mzcleaners.co.uk/", // optional live link
  },
  {
    id: "MZWorks", // unique, no spaces
    name: "MZ Works", // project name
    industry: "Cleaning Services", // industry or sector
    services: ["SEO", "Meta Ads"],
    description: "One or two sentences about what you built and for whom.",
    kind: "client", // 'client' removes the "Concept project" badge
    mockup: "store", // only used if there is no image
    image: "/public/mzworks.png", // screenshot, see step 2
    url: "https://www.mzworks.co.uk/", // optional live link
  },
  {
    id: "TheTrinketBloom", // unique, no spaces
    name: "The Trinket Bloom", // project name
    industry: "E-commerece", // industry or sector
    services: ["SEO", "Website Development"],
    description: "One or two sentences about what you built and for whom.",
    kind: "client", // 'client' removes the "Concept project" badge
    mockup: "store", // only used if there is no image
    image: "/public/work3.png", // screenshot, see step 2
    url: "https://thetrinketbloom.shop/", // optional live link
  },
  {
    id: "concept-agency",
    name: "Consultancy Presence",
    industry: "Professional Services",
    services: ["Digital Strategy", "Website", "Business Development"],
    description:
      "An illustrative brand and website concept for a consultancy that wants to look established and attract qualified enquiries.",
    kind: "concept",
    mockup: "agency",
  },
];

/** FOUNDERS — placeholders. Replace with real names, roles, bios, photos (/public/team/*.jpg) and LinkedIn URLs. */
export const founders: Founder[] = [
  {
    name: "Founder Name",
    role: "Technology & Development",
    bio: "Short biography placeholder. Describe this founder’s background, focus and what they bring to clients.",
    linkedin: "",
  },
  {
    name: "Founder Name",
    role: "Marketing & Digital Strategy",
    bio: "Short biography placeholder. Describe this founder’s background, focus and what they bring to clients.",
    linkedin: "",
  },
  {
    name: "Founder Name",
    role: "Business Development & Client Relations",
    bio: "Short biography placeholder. Describe this founder’s background, focus and what they bring to clients.",
    linkedin: "",
  },
];

/** TESTIMONIALS — leave empty until genuine, permitted client feedback exists. The section shows an honest empty state. */
export const testimonials: Testimonial[] = [];

export const faqs: Faq[] = [
  {
    q: "What services does GROVIX offer?",
    a: "We offer website design and development, SEO, social media marketing, Meta Ads (Facebook and Instagram advertising), business development, and digital strategy and consulting — so one team can support your whole digital presence.",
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
    q: "Do you work with international clients?",
    a: "Yes. We work with businesses locally and internationally, and collaborate remotely using clear communication and agreed working hours for calls and updates.",
  },
  {
    q: "How can we get started?",
    a: "Fill in the inquiry form below or message us directly. Tell us about your business and goals, and we’ll get back to you to discuss the best next step.",
  },
];

export const serviceOptions = [
  "Website Development",
  "SEO",
  "Social Media Marketing",
  "Meta Ads",
  "Business Development",
  "Digital Strategy",
  "Multiple Services",
  "Other",
];

/** Editable budget ranges (currency-neutral — change labels freely). */
export const budgetOptions = [
  "Less than 1,000",
  "1,000 – 3,000",
  "3,000 – 7,500",
  "7,500 – 15,000",
  "15,000+",
  "Not sure yet",
];
