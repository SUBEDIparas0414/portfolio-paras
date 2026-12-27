// Your details. Change the text here and the website updates.
// Links left empty ("") stay hidden on the website.

const gh = "https://github.com/SUBEDIparas0414";

export const profile = {
  name: "Parash Subedi",
  url: "", // your domain once it is live, for example "https://example.com.np"
  email: "parassubedi0313@gmail.com",
  phone: "+977 9847303804",
  github: gh,
  facebook: "",
  instagram: "",
  linkedin: "",
  location: "Kathmandu, Nepal",
};

export const firstName = profile.name.split(" ")[0];
export const initials = profile.name.split(" ").map((w) => w[0]).join("");

export const qa = [
  { q: "Who are you?", a: `I’m ${profile.name}, a developer from Kathmandu. I just finished my BSc in Computer Science and Information Technology, and I build full-stack web apps with the MERN stack.` },
  { q: "What do you build?", a: "Web apps that move real work online: a citizenship application portal, a food ordering system and a cafe order manager. I work with REST APIs, JWT authentication, role-based dashboards and responsive interfaces." },
  { q: "What’s your background?", a: "BSc CSIT at Nagarjuna College of Information Technology (2022–2026). I trained in MERN at Zylux IT Solutions, earned a ReactJS certification from Sikaai IT, and I also analyse data with Excel and SPSS." },
  { q: "Why work with you?", a: "I care about the people using the software, not only the code. I’ll ask how your business really runs, build the first working version, and keep improving it with you." },
  { q: "What are you looking for?", a: "A developer role or client project where I can put what I’ve learned into practice, keep learning, and grow with a team." },
];

export const projects = [
  {
    slug: "sns",
    title: "SNS — Sajilo Nagarik Sewa",
    overview: "A web platform that lets citizens apply for citizenship documents online instead of visiting a government office. Applicants move through a multi-step form, upload their documents and follow the status of their application, while admins review and process each one securely.",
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
  { group: "Languages", items: ["JavaScript", "TypeScript", "SQL (basic)"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { group: "Database", items: ["MongoDB (CRUD)"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Axios", "JWT auth"] },
  { group: "Data", items: ["Microsoft Excel", "SPSS"] },
];

export const education = [
  { title: "BSc CSIT", place: "Nagarjuna College of Information Technology, Kathmandu", meta: "2022 – 2026 · 74.60%" },
  { title: "Secondary education", place: "Saipal Academy, Nepal", meta: "Completed 2021 · GPA 3.29" },
];

export const training = [
  { title: "MERN Stack Development", place: "Zylux IT Solutions" },
  { title: "ReactJS Certification", place: "Sikaai IT" },
  { title: "Git and GitHub", place: "Version control and collaboration" },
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
    audience: "Founders who tested an idea by hand — on paper, in spreadsheets, over WhatsApp — and need the first working version",
    turnaround: "6–10 weeks",
    subject: "Web app build",
  },
];
