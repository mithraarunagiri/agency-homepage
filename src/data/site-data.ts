import type { NavItem, ProjectItem, ServiceItem, SocialItem } from "@/types";

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export const services: ServiceItem[] = [
  {
    title: "UI/UX Design",
    description:
      "We craft intuitive interfaces and delightful journeys that convert users into loyal customers.",
    icon: "Palette",
  },
  {
    title: "Web Development",
    description:
      "Fast, scalable Next.js websites engineered for performance, accessibility, and growth.",
    icon: "Code2",
  },
  {
    title: "Branding",
    description:
      "Position your brand with a strategic identity system that stands out in competitive markets.",
    icon: "Gem",
  },
  {
    title: "Digital Marketing",
    description:
      "Data-driven campaigns that amplify reach, improve engagement, and generate measurable ROI.",
    icon: "Megaphone",
  },
];

export const projects: ProjectItem[] = [
  {
    title: "SaaS Dashboard",
    category: "Product Design",
    image: "/portfolio/saas-dashboard.png",
    alt: "Futuristic SaaS analytics dashboard interface",
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "/portfolio/ecommerce-platform.png",
    alt: "High-end e-commerce website screens",
  },
  {
    title: "Branding Campaign",
    category: "Brand Strategy",
    image: "/portfolio/branding-campaign.png",
    alt: "Brand identity and campaign collateral showcase",
  },
  {
    title: "Mobile App Design",
    category: "UI/UX",
    image: "/portfolio/mobile-app-design.png",
    alt: "Modern mobile app UI kit preview",
  },
  {
    title: "Startup Landing Page",
    category: "Conversion Design",
    image: "/portfolio/startup-landing-page.png",
    alt: "Startup landing page with strong CTA sections",
  },
  {
    title: "Marketing Website",
    category: "Growth",
    image: "/portfolio/marketing-website.png",
    alt: "Marketing-focused website with campaign sections",
  },
];

export const socialItems: SocialItem[] = [
  { label: "GitHub", href: "https://github.com", icon: "Globe" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "AtSign" },
  { label: "Twitter", href: "https://twitter.com", icon: "Send" },
];
