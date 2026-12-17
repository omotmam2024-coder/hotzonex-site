import type { SiteImage } from "@/lib/images";

export type ServiceIcon = "globe" | "satellite" | "network" | "router" | "cctv" | "headset" | "code" | "cloud";

export type Service = {
  slug: string;
  title: string;
  /** Used in menus, form options and compact cards. */
  shortTitle: string;
  icon: ServiceIcon;
  image: SiteImage;
  summary: string;
  /** The problems a buyer recognises; shown first on the service page. */
  problems: string[];
  included: string[];
  audience: string;
  /** Search phrases people in South Sudan use for this service; feed the page metadata. */
  keywords: string[];
  faqs: { question: string; answer: string }[];
  /** An optional extra paragraph shown at the end of the service page. */
  note?: { title: string; text: string };
  /** A button to another site, shown beside "Request a quote" (e.g. Hotzonex Cloud). */
  externalLink?: { label: string; href: string };
};

export type Industry = {
  slug: string;
  title: string;
  summary: string;
  needs: string[];
  services: string[];
};

/**
 * A completed job, shown on /projects and the home page. Add only real work, with
 * the client's permission. The projects page and the home-page section stay hidden
 * while this list is empty.
 */
export type Project = {
  client: string;
  sector: string;
  /** Slug of the main service delivered. */
  service: string;
  location: string;
  year: string;
  challenge: string;
  result: string;
  /** Optional photo in src/assets/projects/, imported in src/lib/images.ts. */
  image?: SiteImage;
};

const services: Service[] = [
  {
    slug: "business-home-internet",
    title: "Business & home internet",
    shortTitle: "Internet connectivity",
    icon: "globe",
    image: "router",
    summary:
      "Dedicated internet for offices, compounds, shops and homes in Juba: planned around your site, installed by our own technicians and supported after handover.",
    problems: [
      "Staff lose hours to a connection that drops or crawls during the working day.",
      "Several buildings or floors need to share one connection fairly.",
      "Nobody local to call when the internet goes down.",
    ],
    included: [
      "Site visit and connectivity recommendation",
      "Router, Wi-Fi and cabling installation",
      "Bandwidth sharing and user limits where needed",
      "Ongoing troubleshooting and support",
    ],
    audience: "Offices, NGO compounds, shops, hotels and households that depend on the internet every day.",
    keywords: ["internet provider Juba", "office internet South Sudan", "home internet Juba"],
    faqs: [
      {
        question: "How soon can you install?",
        answer:
          "After a short site visit we send a written quote that includes the installation timeline, which depends on the site and the equipment.",
      },
    ],
  },
  {
    slug: "starlink-installation-activation",
    title: "Starlink installation & activation",
    shortTitle: "Starlink installation",
    icon: "satellite",
    image: "dish",
    summary:
      "Professional Starlink installation for offices, field sites and homes: safe mounting, activation, Wi-Fi coverage for the whole compound and a tested handover.",
    problems: [
      "No reliable fibre or mobile data where your team works.",
      "A Starlink kit was bought but never set up properly.",
      "The dish works, but Wi-Fi does not reach every room or building.",
    ],
    included: [
      "Site survey and dish placement",
      "Secure roof, pole or wall mounting with weatherproof cabling",
      "Activation and account setup",
      "Wi-Fi extension across the compound with MikroTik or mesh",
      "Speed testing and handover to your team",
    ],
    audience: "NGOs, field offices, lodges, schools and homes that need dependable satellite internet.",
    keywords: ["Starlink installation Juba", "Starlink South Sudan", "Starlink activation South Sudan"],
    faqs: [
      {
        question: "Can you install a Starlink kit we already bought?",
        answer: "Yes. We install, activate and configure kits bought elsewhere, and can extend the Wi-Fi across your site.",
      },
    ],
  },
  {
    slug: "network-installation-cabling",
    title: "Network installation & structured cabling",
    shortTitle: "Network installation",
    icon: "network",
    image: "cabling",
    summary:
      "Clean, labelled Cat6 cabling, switches, racks and Wi-Fi access points for new and growing offices, designed to be easy to maintain.",
    problems: [
      "Loose cables, unlabelled ports and nobody who knows how the network fits together.",
      "Wi-Fi dead spots in meeting rooms and outer buildings.",
      "A new office that needs to be ready on moving day.",
    ],
    included: [
      "Network design and equipment list",
      "Cat6 cable running and termination",
      "Rack, switch and patch-panel installation",
      "Wi-Fi access point placement and setup",
      "Testing, labelling and network documentation",
    ],
    audience: "Offices, schools, hotels and organizations setting up or upgrading a local network.",
    keywords: ["network installation Juba", "Cat6 cabling South Sudan", "structured cabling Juba"],
    faqs: [
      {
        question: "Do you provide the equipment?",
        answer:
          "Yes. We supply TP-Link and MikroTik networking equipment, or install equipment you already own. The quote lists every item.",
      },
    ],
  },
  {
    slug: "mikrotik-configuration-hotspot",
    title: "MikroTik & Wi‑Fi hotspot systems",
    shortTitle: "MikroTik & hotspots",
    icon: "router",
    image: "accessPoint",
    summary:
      "MikroTik routers and hotspot systems configured for control: user logins, vouchers, bandwidth limits, guest networks and secure remote management.",
    problems: [
      "Guests or staff use all the bandwidth and the network slows for everyone.",
      "You want to sell Wi-Fi access or give guests time-limited codes.",
      "Router settings nobody remembers, with default passwords.",
    ],
    included: [
      "MikroTik router setup and security hardening",
      "Hotspot login pages, vouchers and user profiles",
      "Bandwidth management and guest/staff separation",
      "Monitoring, backups and remote support",
    ],
    audience: "Hotels, lodges, cafés, compounds, schools and businesses that share or sell internet access.",
    keywords: ["MikroTik configuration Juba", "MikroTik hotspot South Sudan", "Wi-Fi hotspot setup Juba"],
    faqs: [
      {
        question: "Can you set up a voucher hotspot for my business?",
        answer:
          "Yes. We run our own public Wi-Fi hotspots in Juba, and set up the same voucher system for hotels, cafés and compounds.",
      },
    ],
    note: {
      title: "Looking for Hotzonex public Wi-Fi?",
      text: "Hotzonex also runs public Wi-Fi hotspots in Juba. Vouchers are sold at our offices. Call or WhatsApp us to find the nearest one.",
    },
  },
  {
    slug: "cctv-security-systems",
    title: "CCTV & security systems",
    shortTitle: "CCTV & security",
    icon: "cctv",
    image: "desk",
    summary:
      "CCTV cameras and recorders for offices, shops, compounds and homes, with viewing on your phone and a clear handover to your team.",
    problems: [
      "No record of who enters the compound or the shop.",
      "Old cameras that do not record, or that nobody can view.",
      "You want to check your premises from your phone.",
    ],
    included: [
      "Site assessment and camera plan",
      "Camera, recorder and cabling installation",
      "Phone and computer viewing setup",
      "Training, maintenance and support",
    ],
    audience: "Businesses, shops, NGO compounds, schools and homes that need to protect people and property.",
    keywords: ["CCTV installation Juba", "security cameras South Sudan"],
    faqs: [],
  },
  {
    slug: "it-support",
    title: "IT support",
    shortTitle: "IT support",
    icon: "headset",
    image: "equipment",
    summary:
      "An IT partner on call: troubleshooting, software and system support, and email setup for organizations without a full IT team.",
    problems: [
      "No in-house IT staff, so small problems stop the whole office.",
      "Email, printers and shared files that never quite work.",
    ],
    included: [
      "On-site and remote troubleshooting",
      "Software, email and system setup",
      "Printer, file-sharing and backup setup",
      "Monthly support arrangements on request",
    ],
    audience: "NGOs, small businesses, schools and government offices that need dependable IT help.",
    keywords: ["IT support Juba", "IT company South Sudan"],
    faqs: [
      {
        question: "Do you offer monthly support contracts?",
        answer: "Yes. Tell us how many staff and devices you have, and we will propose a monthly arrangement.",
      },
    ],
  },
  {
    slug: "website-software-development",
    title: "Website & software development",
    shortTitle: "Websites & software",
    icon: "code",
    image: "developer",
    summary:
      "Professional websites and custom software that help South Sudanese businesses and organizations look credible online and work more efficiently.",
    problems: [
      "Customers and partners cannot find you online, or your website looks outdated.",
      "Records are kept on paper or in scattered spreadsheets.",
      "You need a system built for the way your organization works.",
    ],
    included: [
      "Discovery and planning",
      "Website design and build, fast on mobile data",
      "Custom web applications and internal tools",
      "Domain, hosting and business email setup",
      "Launch support and updates",
    ],
    audience: "Businesses, NGOs, schools and institutions that need a stronger online presence or custom systems.",
    keywords: ["website design Juba", "web development South Sudan", "software development Juba"],
    faqs: [],
  },
  {
    slug: "hotzonex-cloud-hotspot-software",
    title: "Hotzonex Cloud hotspot software",
    shortTitle: "Hotzonex Cloud",
    icon: "cloud",
    image: "counter",
    summary:
      "Our own app for Wi-Fi hotspot owners: make and sell MikroTik voucher cards, give every cashier and agent a login, and follow every sale and every router from your phone.",
    problems: [
      "Voucher sales are tracked on paper and money goes missing.",
      "You cannot see what each cashier or agent has sold.",
      "You need to be at the router to know who is online.",
    ],
    included: [
      "Sell a voucher card in one tap, and print cards and receipts with your logo",
      "Cashiers and agents with their own login, commission and credit limit",
      "Sales reports by day, site, plan and seller, and who is online on each router",
      "Customers can buy a card from their own phone and pay by mobile money",
    ],
    audience: "Hotspot owners and internet providers who sell Wi-Fi vouchers with MikroTik routers, in Juba and across East Africa.",
    keywords: ["hotspot billing software", "MikroTik voucher software", "WiFi voucher system South Sudan"],
    faqs: [],
    note: {
      title: "Built by Hotzonex and used in our own hotspots",
      text: "We can also install and configure the MikroTik router for you, then connect it to Hotzonex Cloud.",
    },
    externalLink: { label: "Open Hotzonex Cloud", href: "https://www.hotzonex.net" },
  },
];

export const siteConfig = {
  name: "Hotzonex IT Solutions",
  shortName: "Hotzonex",
  tagline: "Internet, networks and IT for organizations in South Sudan",
  description:
    "Hotzonex IT Solutions installs business internet, Starlink, MikroTik and Wi-Fi hotspot systems, networks and CCTV, and builds websites and software for organizations and homes in Juba, South Sudan.",
  url: "https://www.hotzonex.dev",
  // Hotzonex Cloud, the company's own hotspot-management software (a separate site and app).
  cloudUrl: "https://www.hotzonex.net",
  contact: {
    phone: "+211 924 904 216",
    email: "info@hotzonex.net",
    whatsapp: "+211 924 904 216",
    address: "Juba, South Sudan",
    hours: "Every day, 8:00 AM – 5:00 PM",
  },
  services,
  industries: [
    {
      slug: "ngos",
      title: "NGOs & UN agencies",
      summary: "Reliable connectivity for offices, compounds and field sites, with fast local support.",
      needs: ["Starlink at field sites", "Compound-wide Wi-Fi", "Secure office networks", "Ongoing IT support"],
      services: ["starlink-installation-activation", "network-installation-cabling", "it-support"],
    },
    {
      slug: "government",
      title: "Government & institutions",
      summary: "Networks, systems and IT support for ministries, commissions and public offices.",
      needs: ["Office networks", "IT support", "Websites and records systems", "Training and handover"],
      services: ["network-installation-cabling", "it-support", "website-software-development"],
    },
    {
      slug: "hospitality",
      title: "Hotels, lodges & restaurants",
      summary: "Guest Wi-Fi that covers every room, with vouchers and bandwidth control.",
      needs: ["Guest hotspot with vouchers", "Coverage in every room", "CCTV", "Booking website"],
      services: ["mikrotik-configuration-hotspot", "cctv-security-systems", "website-software-development"],
    },
    {
      slug: "education",
      title: "Schools & universities",
      summary: "Internet for classrooms and offices, managed fairly for staff and students.",
      needs: ["Campus Wi-Fi", "Network cabling", "Student and staff access control", "School website"],
      services: ["business-home-internet", "mikrotik-configuration-hotspot", "network-installation-cabling"],
    },
    {
      slug: "business",
      title: "Businesses & shops",
      summary: "Internet, security and an online presence that help your business grow.",
      needs: ["Dependable internet", "CCTV", "IT support", "A professional website"],
      services: ["business-home-internet", "cctv-security-systems", "website-software-development"],
    },
    {
      slug: "homes",
      title: "Homes & residences",
      summary: "Fast home internet and Wi-Fi that reaches every room, installed properly.",
      needs: ["Home internet or Starlink", "Whole-house Wi-Fi", "CCTV"],
      services: ["business-home-internet", "starlink-installation-activation", "cctv-security-systems"],
    },
  ] satisfies Industry[],
  // Add real, completed jobs here (with the client's permission). See the Project type above.
  projects: [] as Project[],
  process: [
    { title: "Tell us what you need", text: "Send a quote request, WhatsApp or call. We ask a few questions about your site." },
    { title: "Site survey", text: "We visit (or review remotely) to understand the building, users and equipment." },
    { title: "Written quote", text: "You receive a clear proposal with the equipment list, price and timeline." },
    { title: "Installation & handover", text: "Our technicians install, test and show your team how everything works." },
    { title: "Ongoing support", text: "We stay on call for troubleshooting, upgrades and maintenance." },
  ],
  reasons: [
    { title: "Local team in Juba", text: "Our technicians are here, so we reach you quickly and know local conditions." },
    { title: "One partner for all IT", text: "Internet, networks, security and software from one accountable team." },
    { title: "Clear written quotes", text: "You see the equipment, price and timeline before any work starts." },
    { title: "Support after handover", text: "We document every installation and stay available when you need help." },
  ],
  faqs: [
    {
      category: "Getting started",
      question: "How do I get a quote?",
      answer:
        "Fill in the quote form, or send us a WhatsApp message with your location and what you need. We reply with questions or a site-visit time, then a written quote.",
    },
    {
      category: "Getting started",
      question: "Do you work outside Juba?",
      answer: "We are based in Juba. Tell us where your site is, and we will confirm in the quote whether and how we can deliver there.",
    },
    {
      category: "Payment",
      question: "How do I pay?",
      answer: "The price, payment terms and any deposit are set out in each written quote before work starts.",
    },
    {
      category: "Services",
      question: "Do you support organizations after installation?",
      answer:
        "Yes. Every installation includes a handover, and we offer ongoing support, either when you call us or as a monthly arrangement.",
    },
    {
      category: "Services",
      question: "Do you install for homes as well as organizations?",
      answer: "Yes. We install internet, Starlink, Wi-Fi and CCTV for homes as well as for offices and organizations.",
    },
    {
      category: "Wi-Fi hotspots",
      question: "Where can I buy Hotzonex Wi-Fi vouchers?",
      answer: "Vouchers are sold at Hotzonex offices in Juba. Call or WhatsApp us and we will direct you to the nearest one.",
    },
  ],
  // Options for the quote form's location field.
  regions: [
    "Juba",
    "Central Equatoria (outside Juba)",
    "Eastern Equatoria",
    "Western Equatoria",
    "Jonglei",
    "Lakes",
    "Northern Bahr el Ghazal",
    "Western Bahr el Ghazal",
    "Unity",
    "Upper Nile",
    "Warrap",
    "Abyei, Pibor or Ruweng",
    "Outside South Sudan",
  ],
};

export function getService(slug: string) {
  return siteConfig.services.find((service) => service.slug === slug);
}

const digits = (value: string) => value.replace(/\D/g, "");

export const phoneHref = `tel:+${digits(siteConfig.contact.phone)}`;

/** A WhatsApp link with a pre-written first message, so every chat says what it is about. */
export function whatsappHref(topic?: string) {
  const text = topic
    ? `Hello Hotzonex, I would like a quote for ${topic}.`
    : "Hello Hotzonex, I would like to ask about your services.";
  return `https://wa.me/${digits(siteConfig.contact.whatsapp)}?text=${encodeURIComponent(text)}`;
}
