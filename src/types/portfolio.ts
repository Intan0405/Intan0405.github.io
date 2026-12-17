export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  category: string;
  role?: string;
  client?: string;
  description: string;
  photos: string[];
  techStack: string[];
  links: ProjectLink[];
}

export interface LocationInfo {
  city: string;
  province: string;
  country: string;
  address: string;
  lat: number;
  lng: number;
  zoom: number;
  note: string;
}

export interface ProfileInfo {
  name: string;
  role: string;
  availabilityText: string;
  isAvailable: boolean;
  headline: string;
  bio: string;
  photo: string;
  education: string;
  educationPeriod: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  programmingLanguages: string[];
  frameworks: string[];
}

export interface PortfolioData {
  profile: ProfileInfo;
  location: LocationInfo;
  projects: ProjectItem[];
}
