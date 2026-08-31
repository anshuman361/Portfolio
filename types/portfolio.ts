export interface SocialLinks {
  linkedin: string;
  github: string;
  leetcode: string;
  twitter?: string;
}

export interface AboutCard {
  title: string;
  text: string;
}

export interface AboutMe {
  intro: string;
  description: string;
  cards: AboutCard[];
}

export interface PersonalInfo {
  name: string;
  nickname: string;
  roleTitle: string;
  tagline: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroQuote: string;
  email: string;
  phone: string;
  location: string;
  avatarUrl: string;
  resumeUrl: string;
  meetingLink: string;
  availabilityStatus: string;
  openForRoles: string;
  openForSecondary: string;
  socialLinks: SocialLinks;
  aboutMe: AboutMe;
}

export interface JourneyStep {
  id: string;
  num: string;
  title: string;
  subtitle: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface Project {
  id: string;
  badge: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  impact: string;
  metrics: string[];
  techStack: string[];
  liveUrl?: string;
  codeUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
  techStack?: string[];
}

export interface Achievement {
  id: string;
  title: string;
  category: string;
  description: string;
  link?: string;
}

export interface ProofStat {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  bgType?: "surface" | "mint" | "sun";
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  bgType?: "surface" | "mint" | "sun";
}

export interface PortfolioData {
  personal: PersonalInfo;
  heroChecklist: string[];
  journey: JourneyStep[];
  skills: SkillCategory[];
  projects: Project[];
  proofStats: ProofStat[];
  experience: Experience[];
  achievements: Achievement[];
  services: ServiceItem[];
}
