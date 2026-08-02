export interface Project {
  id: string;
  number: string;
  title: string;
  category: 'web' | 'ai' | 'iot' | 'ecommerce';
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  features?: string[];
  is3D?: boolean;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  details?: string[];
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  active?: boolean;
  description: string;
  period?: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  category?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  date: string;
}
