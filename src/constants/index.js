import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  weather,
  calendar,
  restaurant,
  hakiTap,
hakiConnect,
hakiEngage,
hakiGrow,
} from "../assets";

export const navLinks = [
  {
    id: "products",
    title: "Products",
  },
  {
    id: "work",
    title: "How it works",
  },
  {
    id: "projects",
    title: "For your business",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

/*
 * Direct contact channels used by the hero, product chapters and the
 * mobile thumb bar. Leave a value empty and those buttons fall back to
 * the #contact form, so nothing links to a dead number.
 * whatsapp: international format, digits only, e.g. "919800000000".
 */
export const contactLinks = {
  whatsapp: "",
  phone: "",
  instagram: "",
};

export const whatsappHref = (message = "") =>
  contactLinks.whatsapp
    ? `https://wa.me/${contactLinks.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`
    : "#contact";

export const phoneHref = () => (contactLinks.phone ? `tel:${contactLinks.phone}` : "#contact");

/* Sample business shown on the demo phone screens (fictional). */
export const demoBusiness = {
  name: "Kaveri Café",
  place: "Koregaon Park, Pune",
  review: "Lovely filter coffee and quick service. The tap stand made leaving a review take seconds.",
};

/*
 * Product chapters. `visual` picks the drawn scene; chapters without a
 * built visual are not rendered yet. Spec lines (`gets`) are draft copy:
 * confirm materials and sizes before launch.
 */
export const products = [
  {
    id: "review-stand",
    visual: "tap-stand",
    name: "Google review stand",
    pitch:
      "Customers tap their phone on the stand and your Google review page opens, stars ready. No searching for your business, no app.",
    opens: "Your Google review page",
    usedAt: "Counters, tables, reception desks and checkouts",
    gets: "Stand with NFC chip and a QR code for older phones, finished with your logo",
    ask: "Hi Haki, I'd like a Google review stand for my business.",
  },
  {
    id: "business-card",
    name: "Smart business card",
    pitch: "One tap shares your contact details, website and socials, with a Save contact button.",
    opens: "Your digital profile",
    usedAt: "Owners, agents, sales teams and consultants",
    gets: "NFC card with a QR code on the back",
    ask: "Hi Haki, I'd like smart business cards.",
  },
  {
    id: "digital-profile",
    name: "Digital business profile",
    pitch: "One page for call, WhatsApp, directions, socials, reviews and your catalogue.",
    opens: "Your business page",
    usedAt: "Behind every Haki card and stand, and shareable as a link",
    gets: "A hosted profile page for your business",
    ask: "Hi Haki, I'd like a digital business profile.",
  },
  {
    id: "digital-menu",
    name: "Digital menu",
    pitch: "Table tags that open your menu, prices and specials.",
    opens: "Your menu",
    usedAt: "Cafés, restaurants, hotels and salons",
    gets: "Table tents or stickers with NFC and QR",
    ask: "Hi Haki, I'd like a digital menu for my tables.",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "NFC Technology",
    icon: mobile,
    level: "Expert",
  },
  {
    name: "Smart Links",
    icon: web,
    level: "Expert",
  },
  {
    name: "Digital Profiles",
    icon: creator,
    level: "Expert",
  },
  {
    name: "Google Reviews",
    icon: restaurant,
    level: "Advanced",
  },
  {
    name: "Social Media",
    icon: mobile,
    level: "Advanced",
  },
  {
    name: "QR Integration",
    icon: web,
    level: "Advanced",
  },
  {
    name: "Digital Business Cards",
    icon: creator,
    level: "Expert",
  },
  {
    name: "Customer Engagement",
    icon: git,
    level: "Advanced",
  },
  {
    name: "Contact Sharing",
    icon: mobile,
    level: "Expert",
  },
  {
    name: "Tap-to-Connect",
    icon: web,
    level: "Expert",
  },
  {
    name: "Brand Visibility",
    icon: creator,
    level: "Advanced",
  },
  {
    name: "Smart NFC Products",
    icon: mobile,
    level: "Expert",
  },
];

const experiences = [
  {
    title: "Tap",
    company_name: "Start the Experience",
    icon: hakiTap,
    iconBg: "#383E56",
    date: "Step 01",
    skills: ["NFC", "One Tap", "Instant"],
    points: [
      "Customers simply tap their phone on your Haki NFC product.",
      "No app, QR code, or complicated process is required.",
      "The NFC technology instantly detects the interaction and gets things moving.",
    ],
  },
  {
    title: "Connect",
    company_name: "Open Your Digital Experience",
    icon: hakiConnect,
    iconBg: "#E6DEDD",
    date: "Step 02",
    skills: ["Smart Link", "Mobile", "Seamless"],
    points: [
      "The tap instantly opens the digital destination you've configured.",
      "Send customers to your Google review page, website, contact details, social profiles, or any other link.",
      "One physical product can become a direct bridge between your customer and your business.",
    ],
  },
  {
    title: "Engage",
    company_name: "Turn Taps Into Interactions",
    icon: hakiEngage,
    iconBg: "#383E56",
    date: "Step 03",
    skills: ["Reviews", "Contacts", "Socials"],
    points: [
      "Make it effortless for customers to review, connect, follow, or discover your business.",
      "Give every customer a simple and memorable way to interact with your brand.",
      "Create more meaningful digital interactions without adding friction.",
    ],
  },
  {
    title: "Grow",
    company_name: "Build Better Customer Connections",
    icon: hakiGrow,
    iconBg: "#E6DEDD",
    date: "Step 04",
    skills: ["Engagement", "Visibility", "Growth"],
    points: [
      "Turn everyday customer interactions into opportunities for growth.",
      "Make your business easier to discover, remember, and connect with.",
      "Haki NFC helps bring your physical and digital customer experience together.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Tanmay proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
    date: "March 2024",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Tanmay does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
    date: "July 2024",
  },
  {
    testimonial:
      "After Tanmay optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
    date: "November 2024",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
  {
    name: "Weather Web",
    description:
      "A real-time weather dashboard providing accurate forecasts, conditions, and detailed meteorological data with a sleek, dark-mode user interface.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "api",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: weather,
    source_code_link: "https://tacticalreader.github.io/WEATHER-WEB/",
  },
  {
    name: "Calendar App",
    description:
      "A modern, intuitive calendar application for managing events and schedules, featuring day, week, and month views with color-coded organization.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "html",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: calendar,
    source_code_link: "https://tacticalreader.github.io/Calendar-App/",
  },
  {
    name: "Restaurant Template",
    description:
      "An elegant, responsive landing page template for restaurants, showcasing menus, reservations, and a gallery with a premium visual design.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: restaurant,
    source_code_link: "https://github.com/TacticalReader/Restaurant-template-website",
  },
];

export { services, technologies, experiences, testimonials, projects };
