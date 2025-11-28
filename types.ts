export interface Project {
  id: string;
  slug: string;
  title: string;
  title_vi?: string;
  category: string;
  category_vi?: string;
  image: string;
  year: string;
  client: string;
  description: string;
  description_vi?: string;
  images: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  title_vi?: string;
  excerpt: string;
  excerpt_vi?: string;
  date: string;
  image: string;
  content: string;
  content_vi?: string;
  category: string;
  category_vi?: string;
}

export interface Service {
  id: string;
  title: string;
  title_vi?: string;
  description: string;
  description_vi?: string;
  tags: string[];
  tags_vi?: string[];
}

export interface SocialLink {
  name: string;
  url: string;
}

export interface NavItem {
  label: string;
  label_vi?: string;
  href: string;
}

export interface TeamMember {
  name: string;
  role: string;
  role_vi?: string;
  image: string;
}