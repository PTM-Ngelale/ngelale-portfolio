import user_image from "./user_image.jpg";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import figma from "./figma.png";
import git from "./git.png";
import mongodb from "./mongodb.png";
import right_arrow_white from "./right-arrow-white.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import mail_icon from "./mail_icon.png";
import mail_icon_dark from "./mail_icon_dark.png";
import profile_img from "./profile-img.jpg";
import download_icon from "./download-icon.png";
import hand_icon from "./hand-icon.png";
import header_bg_color from "./header-bg-color.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dark from "./arrow-icon-dark.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";
import web_icon from "./web-icon.png";
import mobile_icon from "./mobile-icon.png";
import ui_icon from "./ui-icon.png";
import graphics_icon from "./graphics-icon.png";
import right_arrow from "./right-arrow.png";
import send_icon from "./send-icon.png";
import right_arrow_bold from "./right-arrow-bold.png";
import right_arrow_bold_dark from "./right-arrow-bold-dark.png";

export const assets = {
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  firebase,
  figma,
  git,
  mongodb,
  right_arrow_white,
  logo,
  logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  download_icon,
  hand_icon,
  header_bg_color,
  moon_icon,
  sun_icon,
  arrow_icon,
  arrow_icon_dark,
  menu_black,
  menu_white,
  close_black,
  close_white,
  web_icon,
  mobile_icon,
  ui_icon,
  graphics_icon,
  right_arrow,
  send_icon,
  right_arrow_bold,
  right_arrow_bold_dark,
};

// -- Currently (§5) --
export const currentlyData = [
  {
    label: "Shipping",
    title: "Flipeet Pay",
    body: "Flipeet's payments app on Google Play. I'm a software developer there: I build the app in React Native and ship each release with EAS Build.",
  },
  {
    label: "Building",
    title: "NanoTek Commerce",
    body: "A platform where several businesses run their own store and bookings, with staff roles and one login.",
  },
  {
    label: "Studying",
    title: "MBA · Miva Open University",
    body: "Expected January 2028, alongside Microsoft's Azure AI Engineer certification.",
  },
];

// -- Experience (from the CV) --
export const experienceData = [
  {
    role: "Founder and Lead Developer",
    company: "NanoTek Innovations Limited",
    dates: "Oct 2026 – present",
    place: "Port Harcourt",
    points: [
      "Built and launched websites for local businesses, including GRIT Quad Biking Arena, Czysty Cleaners, Charlie's Grill and The Courtyard Cafe.",
      "Built Port City Experience, a ticketing site for a three-day festival that takes card payments through Flutterwave.",
      "Now building a same-day delivery booking system for The Courtyard Cafe's estate residents, and NanoTek Commerce, a multi-business store and booking platform (Next.js, TypeScript, Supabase).",
      "Every change goes through a GitHub pull request and a review before it's merged, then deploys to Vercel.",
    ],
  },
  {
    role: "Mobile App Developer",
    company: "Flipeet",
    dates: "Sept 2025 – present",
    place: "Remote, part-time",
    points: [
      "Hired to build the Flipeet Pay mobile app in React Native and Expo. People use it to hold stablecoins (USDC, USDT and cNGN), swap them to naira paid straight into their bank account, send money and pay bills.",
      "Built the exchange rate and fee display, so users see exactly what they'll get before they confirm a swap.",
      "Add features as the app grows and ship each release to Google Play with EAS Build.",
      "Meet the team on video twice a week to plan work and review what's been built.",
    ],
  },
  {
    role: "Technical Consultant",
    company: "Olare Learning Institute",
    dates: "Apr 2025 – Sept 2026",
    place: "Remote",
    points: [
      "Looked after everything technical for the institute.",
      "Built and maintained its website in Next.js, including the course pages, applications and student login.",
      "Kept its LearnWorlds learning platform up to date and helped students and customers sort out technical problems.",
    ],
  },
  {
    role: "Software Engineer (Full-stack)",
    company: "Expectoo Technologies",
    dates: "Nov 2022 – Dec 2024",
    place: "Port Harcourt",
    points: [
      "Built web apps with React and Next.js, and mobile apps with React Native.",
    ],
  },
];

// -- Featured projects (§6): live work, real domains first --
export const workData = [
  {
    slug: "flipeet-pay",
    title: "Flipeet Pay",
    category: "Mobile app · Built for Flipeet",
    status: "live",
    summary:
      "Payments app for holding stablecoins, swapping to naira, sending money and paying bills.",
    stack: ["React Native", "Expo", "Redux", "EAS Build"],
    bgImage: "/work/flipeet.jpg",
    url: "https://play.google.com/store/apps/details?id=com.flipeet.pay",
  },
  {
    slug: "czysty",
    title: "Czysty Cleaners",
    category: "Client website",
    status: "live",
    summary:
      "Website for a laundry and cleaning business, with monthly plans and quote requests on WhatsApp.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    bgImage: "/work/czysty.jpg",
    url: "https://czystycleaners.com",
  },
  {
    slug: "olare-learning",
    title: "Olare Learning Institute",
    category: "Client website",
    status: "live",
    summary:
      "Website for a UK training institute that runs BCS-accredited courses, linked to its LearnWorlds platform.",
    stack: ["Next.js"],
    bgImage: "/work/olare.jpg",
    url: "https://www.olarelearninginstitute.co.uk",
  },
  {
    slug: "port-city-experience",
    title: "Port City Experience",
    category: "Ticketing site · Payments",
    status: "live",
    summary:
      "Ticketing site for a three-day festival in Eleme, with card payments through Flutterwave.",
    stack: ["Next.js", "Flutterwave"],
    bgImage: "/work/portcity.jpg",
    url: "https://portcityxp.com",
  },
  {
    slug: "grit-quad",
    title: "GRIT Quad Biking Arena",
    category: "Client website",
    status: "live",
    summary:
      "Website for Port Harcourt's quad biking arena, showing its rides, events, gallery and prices.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    bgImage: "/work/grit.jpg",
    url: "https://gritquad.com",
  },
  {
    slug: "charlies-grill",
    title: "Charlie's Grill",
    category: "Client website",
    status: "live",
    summary:
      "Restaurant site with a tabbed menu, a call button on phones and a map that loads when tapped.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    bgImage: "/work/charlies.jpg",
    url: "https://charlies-grill-ashy.vercel.app",
  },
];

// -- More builds / secondary grid (§6) --
export const moreBuildData = [
  {
    slug: "courtyard-cafe",
    title: "The Courtyard Cafe",
    category: "Client · website",
    status: "live",
    summary:
      "Website for a café and kitchen in Port Harcourt. A delivery booking flow for estate residents is in progress.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    url: "https://courtyardcafeph.vercel.app",
  },
  {
    slug: "nanotek-commerce",
    title: "NanoTek Commerce",
    category: "Platform",
    status: "in-build",
    summary:
      "Several businesses run their own store and bookings, with staff roles and one login across businesses.",
    stack: ["Next.js", "TypeScript", "Supabase"],
  },
  {
    slug: "finagent",
    title: "FinAgent",
    category: "AI assistant",
    status: "in-build",
    summary:
      "A financial assistant with a terminal-style UI. Web and mobile share the same Hono backend and reasoning layer.",
    stack: ["Hono", "Next.js", "Expo", "TypeScript"],
  },
  {
    slug: "ratewatch",
    title: "RateWatch",
    category: "AI agent",
    status: "in-build",
    summary:
      "Tracks FX and crypto rates, stores history in Supabase, and answers questions about what's moved and why.",
    stack: ["Function calling", "Supabase", "TypeScript"],
  },
  {
    slug: "briefbot",
    title: "BriefBot",
    category: "Research agent",
    status: "in-build",
    summary:
      "Give it a topic and it plans the research, searches Bing, and pulls together a sourced brief.",
    stack: ["Azure AI Foundry", "TypeScript"],
  },
  {
    slug: "docagent",
    title: "DocAgent",
    category: "Document agent",
    status: "in-build",
    summary:
      "Upload a PDF, such as a statement or invoice, and ask it questions. It answers from the document.",
    stack: ["Azure AI Foundry", "PDF", "RAG"],
  },
  {
    slug: "oli-brochure",
    title: "OLI Brochure",
    category: "Client · editorial",
    status: "shipped",
    summary:
      "15-page editorial brochure for a UK IT training company. Designed in HTML, exported to print-ready PDF.",
    stack: ["HTML to PDF", "Design"],
  },
  {
    slug: "bantazone",
    title: "BantaZone",
    category: "Mobile product",
    status: "in-build",
    summary: "A football app for African fans, aiming for AFCON 2027.",
    stack: ["React Native", "Expo"],
  },
  {
    slug: "retail-pos",
    title: "Retail POS",
    category: "Offline-first app",
    status: "in-build",
    summary: "Offline-first point of sale for Nigerian retail.",
    stack: ["React Native", "Expo"],
  },
];

// -- Capabilities / services (§7) --
export const serviceData = [
  {
    icon: assets.mobile_icon,
    title: "Mobile apps",
    description:
      "React Native and Expo apps for iOS and Android, with Redux, Zustand or React Query for state, and releases through EAS Build.",
    link: "",
  },
  {
    icon: assets.web_icon,
    title: "Websites and web apps",
    description:
      "Next.js, React, TypeScript and Tailwind CSS. Fast, responsive sites for real businesses, live on their own domains.",
    link: "",
  },
  {
    icon: assets.code_icon,
    title: "Backend and payments",
    description:
      "Supabase for data and auth, REST APIs, scheduled jobs and email with Resend. Card payments with Flutterwave.",
    link: "",
  },
  {
    icon: assets.ui_icon,
    title: "AI side projects",
    description:
      "Tool-using agents on Azure AI Foundry and the Anthropic API, like FinAgent and RateWatch. Still in progress.",
    link: "",
  },
];

// -- About info cards (§9 fact list) --
export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: "Stack",
    description: "React · React Native · Next.js · TypeScript · Expo",
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: "Education",
    description: "BSc Computer Science, Caleb University · MBA in progress, Miva",
  },
  {
    icon: assets.project_icon,
    iconDark: assets.project_icon_dark,
    title: "Availability",
    description: "Open to remote roles · Based in Port Harcourt, Nigeria",
  },
];

// -- Certifications (§8) --
export const certsData = [
  {
    status: "In progress",
    title: "Azure AI Engineer — AI-103",
    detail: "Azure AI Apps & Agents Developer Associate",
  },
  {
    status: "In progress",
    title: "GitHub Agentic AI Developer — GH-600",
    detail: "Agent architecture, tool use, multi-agent coordination",
  },
  {
    status: "Completed",
    title: "Azure AI Foundry",
    detail: "Microsoft AI Skills Fest course",
  },
  {
    status: "Completed",
    title: "Anthropic Academy",
    detail: "Claude API · MCP · Agent Skills",
  },
];

export const toolsData = [
  assets.vscode,
  assets.firebase,
  assets.mongodb,
  assets.figma,
  assets.git,
];
