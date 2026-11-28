import type { LucideIcon } from 'lucide';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  status: 'live' | 'beta' | 'wip';
  link: string;
  accent: string;
  year: string;
}

export interface SkillCategory {
  title: string;
  items: { name: string; level: number }[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface ToastPayload {
  message: string;
  type?: 'info' | 'success';
}
