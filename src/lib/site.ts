import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Bot,
  CalendarClock,
  Car,
  CircleDollarSign,
  ClipboardList,
  HeartPulse,
  Home,
  Radar,
  TimerReset,
  Workflow,
} from "lucide-react";

export const siteConfig = {
  name: "Savari",
  tagline: "Save the hours. Grow the business.",
  description:
    "AI and automation consulting for South African SMEs that need faster lead follow-up, less admin, and practical systems that pay for themselves.",
  url: "https://savari-app.vercel.app",
  email: "hello@savari.co.za",
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
];

export const serviceLadder = [
  {
    title: "Free Audit",
    price: "R0",
    duration: "20 minutes",
    description:
      "A no-pressure conversation where we find one obvious leak and show one practical fix.",
    icon: CalendarClock,
  },
  {
    title: "AI Assessment",
    price: "R2,000",
    duration: "90 minutes + report",
    description:
      "A written roadmap with the top 3-5 automations to fix, in priority order, with cost and return.",
    icon: ClipboardList,
  },
  {
    title: "Concierge",
    price: "R3,000/mo",
    duration: "Ongoing",
    description:
      "Two strategy calls a month, WhatsApp support, and hands-on implementation alongside your team.",
    icon: BadgeCheck,
  },
  {
    title: "Full Build",
    price: "From R12k",
    duration: "Done for you",
    description:
      "High-value automations such as a speed-to-lead agent that responds, qualifies, and books.",
    icon: Bot,
  },
];

export const painPoints = [
  {
    title: "Missed leads",
    text: "Property24, AutoTrader, Facebook, and WhatsApp enquiries wait for hours while ready buyers move on.",
    icon: Radar,
  },
  {
    title: "Manual admin",
    text: "Quotes, reminders, document chasing, follow-ups, and repeated questions keep owners away from growth.",
    icon: Workflow,
  },
  {
    title: "Dead after-hours",
    text: "Nights and weekends become silent gaps, exactly when many prospects finally have time to enquire.",
    icon: TimerReset,
  },
];

export const industries = [
  {
    title: "Estate agencies",
    text: "Instant response for portal leads, buyer qualification, and call booking before competitors reply.",
    icon: Home,
  },
  {
    title: "Car dealerships",
    text: "Qualify AutoTrader leads, route serious buyers, and book test drives while the team is on the floor.",
    icon: Car,
  },
  {
    title: "Medical practices",
    text: "Automated confirmations, rescheduling, and recurring patient questions that reduce no-shows.",
    icon: HeartPulse,
  },
  {
    title: "Accountants & brokers",
    text: "Document chasing, renewal follow-up, and deadline reminders handled without daily manual nudges.",
    icon: CircleDollarSign,
  },
];

export const principles = [
  {
    title: "WhatsApp-first",
    text: "Savari builds around the channels South African owners and customers already use every day.",
  },
  {
    title: "Plain language",
    text: "No jargon, no mystery stack, no expensive platform lock-in. Just clear systems that work.",
  },
  {
    title: "Value before sale",
    text: "The first session gives one real insight. The paid work earns trust by being useful immediately.",
  },
  {
    title: "Tool-agnostic",
    text: "Recommendations fit the business, budget, and team. Existing tools are used before new costs are added.",
  },
];

export const processSteps = [
  {
    label: "01",
    title: "Find the leak",
    text: "A free 20-minute audit identifies where time, leads, or money are slipping through the cracks.",
  },
  {
    label: "02",
    title: "Map the business",
    text: "The 90-minute assessment covers leads, follow-up, communication, documents, payments, and team workflows.",
  },
  {
    label: "03",
    title: "Prioritise the roadmap",
    text: "Each recommendation is ranked by speed, cost, impact, and how quickly the owner will feel relief.",
  },
  {
    label: "04",
    title: "Build calmly",
    text: "Implementation starts with the fastest win, then compounds into repeatable automations and owner freedom.",
  },
];

export const auditQuestions = [
  "What takes up most of your time that is not your core work?",
  "Where do leads or customers fall through the cracks?",
  "What do you do manually every week that should happen automatically?",
  "What happens to enquiries after hours or when the team is busy?",
  "If you could fix one thing this month, what would it be?",
];

export type IconCard = {
  title: string;
  text: string;
  icon: LucideIcon;
};
