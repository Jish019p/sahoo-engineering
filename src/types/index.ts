export interface TeamMember {
  id: number;
  name: string;
  position: string;
  image: string;
  social: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  rate?: number;
  unit?: string;
  category?: string;
}

export interface Client {
  id: number;
  name: string;
  description: string;
  image: string;
}

export interface Stat {
  id: number;
  number: number;
  label: string;
  icon: string;
}

export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  image?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
