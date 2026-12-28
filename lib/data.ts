// Your details. Change the text here and the website updates.
// Links left empty ("") stay hidden on the website.

const gh = "https://github.com/SUBEDIparas0414";

export const profile = {
  name: "Parash Subedi",
  url: "", // your domain once it is live, for example "https://example.com.np"
  email: "parassubedi0313@gmail.com",
  phone: "+977 9847303804",
  whatsapp: "9779847303804", // country code first, numbers only
  github: gh,
  facebook: "",
  instagram: "",
  linkedin: "",
  location: "Kathmandu, Nepal",
};

export const firstName = profile.name.split(" ")[0];
export const initials = profile.name.split(" ").map((w) => w[0]).join("");

// Opens a chat with you, with a first message already written.
export const whatsappLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`Hi ${firstName}, I saw your portfolio and want to talk about a project.`)}`;

export const qa = [
  { q: "Who are you?", a: `I’m ${profile.name}, a developer from Kathmandu. I build full-stack web apps with React, Next.js, Node.js and MongoDB, from the database to the screens people use.` },
  { q: "What do you build?", a: "Web apps that move real work online: a restaurant website that takes orders on WhatsApp, a citizenship application portal, a food ordering system and a cafe order manager. I work with REST APIs, secure sign-in, owner dashboards and responsive interfaces." },
  { q: "Where have you worked?", a: "I was a frontend developer intern at Zylux IT Solution and a full-stack developer intern at Sipalaya InfoTech, both in Kathmandu." },
  { q: "Why work with you?", a: "I care about the people using the software, not only the code. I’ll ask how your business really runs, build the first working version, and keep improving it with you." },
  { q: "What are you looking for?", a: "A developer role or client project where I can put what I’ve learned into practice, keep learning, and grow with a team." },
];

// `color` and `ink` are the background and text colours of a project, taken from its own design.
export const projects = [
  {
    slug: "dinner-house",
    title: "Dinner House",
    color: "#D9AF5E",
    ink: "#21130A",
    overview: "The website of Dinner House, a restaurant in Shankhamul, Kathmandu. Customers read the full menu, build an order and send it on WhatsApp with their location on the map, so the rider can find the door. The owner sees every order and the money collected on a private page.",
    period: "",
    duration: "",
    live: "", // the project's website, if it is online
    github: `${gh}/dinner-house`,
    sub: "Restaurant website with WhatsApp ordering",
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Supabase"],
    points: [
      "Full menu of 101 dishes in 21 sections, with prices, search and a vegetarian filter.",
      "Orders for delivery, pick up or eating in, written out and sent on WhatsApp.",
      "Delivery orders carry a Google Maps link, chosen by GPS or by dragging a map to the door.",
      "Private owner page with live orders, customers, and money collected per day and per month.",
      "Database rules so customers can only place orders and only owners can read them.",
      "Every public page is saved as ready HTML with restaurant details, so search engines can read it.",
    ],
  },
  {
    slug: "sns",
    title: "Sajilo Nagarik Sewa",
    color: "#B1AAF0",
    ink: "#17205A",
    overview: "SNS is a web platform that lets citizens apply for citizenship documents online instead of visiting a government office. Applicants move through a multi-step form, upload their documents and follow the status of their application, while admins review and process each one securely.",
    period: "", // e.g. "Jan – Mar 2026"
    duration: "", // e.g. "3 months"
    live: "", // the project's website, if it is online
    github: `${gh}/snsfrontend`,
    sub: "Digital citizenship application platform",
    stack: ["Next.js", "Tailwind CSS", "Express.js", "JWT"],
    points: [
      "Citizens apply for citizenship documents remotely, without visiting a government office.",
      "Multi-step form workflow with file uploads and an application status dashboard.",
      "Role-based login (admin and user) secured with JWT.",
    ],
  },
  {
    slug: "trio-order",
    title: "Trio-Order",
    color: "#36200F",
    ink: "#FFC933",
    overview: "A food ordering platform where customers browse products, fill a cart and place orders, with JWT sign-in and email verification. I also built a small Apriori-based demo to explore personalised recommendations.",
    period: "",
    duration: "",
    live: "", // the project's website, if it is online
    github: `${gh}/Trio-Order`,
    sub: "Food ordering system",
    stack: ["React", "Express", "MongoDB", "JWT"],
    points: [
      "Product listing, cart and order placement.",
      "JWT sign-in with email verification.",
      "Small Apriori-based demo exploring personalised recommendations.",
    ],
  },
  {
    slug: "cloudcafe",
    title: "CloudCafe",
    color: "#0C6B58",
    ink: "#F1FAF7",
    overview: "A cafe ordering system with separate client and admin interfaces. Customers place personalised orders from their own view, every order reaches the admin dashboard with the customer’s name, details and contact number, and the admin assigns order IDs for the restaurant to process.",
    period: "",
    duration: "",
    live: "", // the project's website, if it is online
    github: "", // add the link once this code is on GitHub
    sub: "Cafe order management system",
    stack: ["MongoDB", "Express", "React", "Node.js", "Axios"],
    points: [
      "Separate client and admin interfaces for sending and receiving orders.",
      "Every order reaches the admin dashboard with customer name, details and contact number.",
      "Admin assigns order IDs for the restaurant from a CMS-style panel.",
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "SQL", "HTML", "CSS"] },
  { group: "Frontend", items: ["React", "Next.js", "React Router", "Vite", "Tailwind CSS", "Framer Motion"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Supabase"] },
  { group: "Databases", items: ["MongoDB", "Mongoose", "PostgreSQL"] },
  { group: "Login and security", items: ["JWT", "Password hashing", "Email verification", "Admin and user roles", "Database access rules"] },
  { group: "Forms and files", items: ["React Hook Form", "Zod", "File uploads"] },
  { group: "Orders and payments", items: ["Stripe", "WhatsApp ordering", "Delivery maps with OpenStreetMap"] },
  { group: "Search engines", items: ["Ready-made HTML pages", "Sitemaps", "Structured data"] },
  { group: "Data", items: ["Product recommendations (Apriori)", "Excel", "SPSS"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Axios"] },
];

// Where you have worked. `dates` is optional, for example "Jan – Mar 2026".
export const experience = [
  {
    company: "Zylux IT Solution",
    role: "Frontend developer intern",
    about: "A software company in New Baneshwor, Kathmandu, that builds websites, mobile apps and custom software for businesses.",
    url: "https://www.zyluxitsolution.com/",
    dates: "",
  },
  {
    company: "Sipalaya InfoTech",
    role: "Full-stack developer intern",
    about: "An IT training and software company in Koteshwor, Kathmandu, that teaches technology courses and builds digital products for businesses.",
    url: "https://sipalaya.com/",
    dates: "",
  },
];

export const services = [
  {
    id: "website",
    title: "Business website build",
    audience: "Kathmandu businesses running on a Facebook page and a phone number, who need a real site people can find on Google",
    turnaround: "2–3 weeks",
    subject: "Business website build",
  },
  {
    id: "webapp",
    title: "Web app build",
    audience: "founders who tested an idea by hand — on paper, in spreadsheets, over WhatsApp — and need the first working version",
    turnaround: "6–10 weeks",
    subject: "Web app build",
  },
];

export type Project = (typeof projects)[number];
