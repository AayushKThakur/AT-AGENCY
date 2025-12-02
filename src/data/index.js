// src/data/index.js

import {
  BotMessageSquare,
  BatteryCharging,
  Fingerprint,
  ShieldHalf,
  PlugZap,
  GlobeLock,
} from "lucide-react";

import user1 from "../assets/profile-pictures/user1.jpg";
import user2 from "../assets/profile-pictures/user2.jpg";
import user3 from "../assets/profile-pictures/user3.jpg";
import user4 from "../assets/profile-pictures/user4.jpg";
import user5 from "../assets/profile-pictures/user5.jpg";
import user6 from "../assets/profile-pictures/user6.jpg";

// ------------------------
// Navigation
// ------------------------
export const navItems = [
  { label: "Services", href: "#" },
  { label: "Process", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Testimonials", href: "#" },
];

// ------------------------
// Testimonials
// ------------------------
export const testimonials = [
  {
    user: "Aarav Patel",
    company: "NovaWorks Studio",
    image: user1,
    text: "Working with this agency felt effortless. They understood our brand immediately and delivered a polished website that boosted conversions within weeks.",
  },
  {
    user: "Sofia Martinez",
    company: "Brightline Media",
    image: user2,
    text: "Top-tier communication, clean design, and fast execution. They helped us establish a professional online presence we’re finally proud of.",
  },
  {
    user: "Liam Carter",
    company: "Carter & Co.",
    image: user3,
    text: "The team went above and beyond with strategy and branding direction. Their attention to detail and forward-thinking approach is unmatched.",
  },
  {
    user: "Olivia Chen",
    company: "Veridian Labs",
    image: user4,
    text: "They completely transformed our outdated website into a modern, high-performing platform. Our customers noticed the difference immediately.",
  },
  {
    user: "Jason Moore",
    company: "Moore Digital",
    image: user5,
    text: "Professional, fast, and extremely reliable. The agency consistently delivers quality work without sacrificing creativity.",
  },
  {
    user: "Emily Brooks",
    company: "SparkHive",
    image: user6,
    text: "From the initial call to the final launch, everything was handled flawlessly. We’ll be partnering with them for many more projects.",
  },
];

// ------------------------
// Features (Agency Services)
// ------------------------
export const features = [
  {
    icon: BotMessageSquare,
    text: "AI-Powered Design Intelligence",
    description:
      "Leverage cutting-edge AI tools to create stunning, conversion-optimized designs that understand your audience and drive results.",
  },
  {
    icon: Fingerprint,
    text: "Custom Web Applications",
    description:
      "Build scalable, modern web applications with AI-assisted development, ensuring responsive design and exceptional user experiences.",
  },
  {
    icon: ShieldHalf,
    text: "AI-Driven SEO & Performance",
    description:
      "Utilize AI algorithms to optimize search rankings, improve site speed, and deliver lightning-fast, mobile-first experiences.",
  },
  {
    icon: BatteryCharging,
    text: "Rapid Prototyping & MVP Development",
    description:
      "Accelerate your product launch with AI-powered rapid prototyping, turning ideas into functional MVPs in record time.",
  },
  {
    icon: PlugZap,
    text: "Smart Integrations & Automation",
    description:
      "Connect your systems seamlessly with AI-enhanced integrations, automated workflows, and intelligent business tools.",
  },
  {
    icon: GlobeLock,
    text: "AI-Enhanced Maintenance & Support",
    description:
      "Proactive monitoring, AI-powered security, automated updates, and 24/7 support to keep your digital presence optimized.",
  },
];

// ------------------------
// Workflow / Process Highlights
// ------------------------
export const checklistItems = [
  {
    title: "Discovery & AI Strategy",
    description:
      "We analyze your goals, audience, and market position while leveraging AI insights to create a data-driven development roadmap.",
  },
  {
    title: "AI-Assisted Design & Prototyping",
    description:
      "Using AI design tools, we create stunning, user-centric interfaces and rapid prototypes that validate concepts before full development.",
  },
  {
    title: "Intelligent Development & Testing",
    description:
      "AI-powered coding assistants and automated testing ensure high-quality, scalable applications built with modern frameworks and best practices.",
  },
  {
    title: "Deployment & Continuous Optimization",
    description:
      "Seamless deployment with AI-driven performance monitoring, automated updates, and ongoing optimization to maximize ROI.",
  },
];

// ------------------------
// Pricing
// ------------------------
export const pricingOptions = [
  {
    title: "Landing Page",
    price: "$1,499",
    features: [
      "Single-page responsive design",
      "AI-optimized conversion elements",
      "Basic SEO setup",
      "Mobile-first development",
      "30 days free support",
    ],
  },
  {
    title: "Professional",
    price: "$4,999",
    features: [
      "Multi-page web application",
      "Custom UI/UX design",
      "Advanced SEO optimization",
      "Analytics & performance monitoring",
      "3 months free maintenance",
    ],
  },
  {
    title: "Enterprise",
    price: "$12,999",
    features: [
      "Full-scale web application",
      "Custom design system",
      "AI-powered features integration",
      "Advanced analytics dashboard",
      "1 year premium support & updates",
    ],
  },
];

// ------------------------
// Footer Links
// ------------------------
export const resourcesLinks = [
  { href: "#", text: "Start Your Project" },
  { href: "#", text: "Development Guide" },
  { href: "#", text: "Design System" },
  { href: "#", text: "Tech Blog" },
  { href: "#", text: "Client Portal" },
];

export const platformLinks = [
  { href: "#", text: "Web Development" },
  { href: "#", text: "Portfolio" },
  { href: "#", text: "Tech Stack" },
  { href: "#", text: "Process" },
  { href: "#", text: "Pricing" },
];

export const communityLinks = [
  { href: "#", text: "Newsletter" },
  { href: "#", text: "Developer Community" },
  { href: "#", text: "Webinars" },
  { href: "#", text: "Partnerships" },
  { href: "#", text: "Join Our Team" },
];
