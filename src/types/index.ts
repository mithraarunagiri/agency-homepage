export interface NavItem {
  id: string;
  label: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: "Palette" | "Code2" | "Gem" | "Megaphone";
}

export interface ProjectItem {
  title: string;
  category: string;
  image: string;
  alt: string;
}

export interface SocialItem {
  label: string;
  href: string;
  icon: "Globe" | "AtSign" | "Send";
}
