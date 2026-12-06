export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  photo?: string;
  bio: string[];
  education: string[];
  interests: string[];
}
export interface Contact {
  id: string;
  label: string;
  kind: "email" | "link";
  url: string;
  description: string;
}
export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  techStack: string[];
  features: string[];
  links: { github?: string; demo?: string };
  challenges?: string;
  results?: string;
  status?: string;
}
export interface SkillGroup {
  title: string;
  items: { name: string; description?: string }[];
  note?: string;
}
export interface Role {
  id: string;
  title: string;
  company: string;
  period: string;
  type: string;
  location?: string;
  description: string;
  achievements: string[];
  ongoing?: boolean;
}
export interface Milestone {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
}
export interface Interest {
  id: string;
  title: string;
  description: string;
  icon?: string;
}
