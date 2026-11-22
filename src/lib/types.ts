export interface InspectionRequest {
  id: string;
  facilityName: string;
  clientName: string;
  company: string;
  phone: string;
  email: string;
  facilityType: string;
  city: string;
  area: string;
  preferredDate: string;
  notes: string;
  status: 'new' | 'contacted' | 'inspected' | 'proposal_sent' | 'contracted' | 'cancelled';
  createdAt: string;
  assignedEngineer: string;
  estimatedCost?: string;
  priority?: 'high' | 'medium' | 'normal';
}

export interface OperationalPhase {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  slaDays: string;
  icon: string;
  deliverables: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  badge: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  imageUrl?: string;
  features: string[];
  category: string;
  order: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  client: string;
  facilityType: string;
  location: string;
  completionYear: string;
  area: string;
  imageUrl: string;
  category: string;
  scopeOfWork: string[];
  metrics: { label: string; value: string }[];
  description: string;
  featured: boolean;
  active: boolean;
}

export interface ProjectsSettings {
  enabled: boolean; // Master toggle to show/hide projects section & page
  sectionBadge: string;
  sectionTitle: string;
  sectionSubtitle: string;
}

export interface SiteSettings {
  brandName: string;
  brandTagline: string;
  logoUrl: string;
  phone: string;
  hotline: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  branchName: string;
  commercialReg: string;
  workingHours: string;
  socialLinks: {
    twitter: string;
    linkedin: string;
    instagram: string;
    whatsapp: string;
    youtube: string;
    facebook: string;
    tiktok: string;
    snapchat: string;
  };
  images: {
    heroBackground: string;
    heroSlides?: string[];
    engineersPhoto: string;
    boardroomPhoto: string;
    facilitiesPhoto: string;
    logoImage: string;
  };
}

export interface TrackingSettings {
  gtmId: string;
  ga4Id: string;
  metaPixelId: string;
  tiktokPixelId: string;
  twitterPixelId: string;
  snapchatPixelId: string;
  googleSiteVerification?: string;
  bingSiteVerification?: string;
  customHeadScripts: string;
  customBodyScripts: string;
}

export interface CMSContent {
  home: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaText: string;
    activeFacilities: string;
    uptimeSla: string;
    certifiedEngineers: string;
    responseTime: string;
    guaranteeText: string;
    emergencyHotline: string;
  };
  about: {
    heroBadge: string;
    title: string;
    subtitle: string;
    vision: string;
    mission: string;
    foundedYear: string;
    managedSqmMeters: string;
    engineersCount: string;
    commitments: { title: string; desc: string }[];
  };
  howWeWork: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    stats: {
      slaRate: string;
      facilitiesCount: string;
      certifiedEngineers: string;
      satisfactionRate: string;
    };
    phases: OperationalPhase[];
  };
  sectors: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    items: {
      id: string;
      title: string;
      desc: string;
      icon: string;
      stats: string;
    }[];
  };
}

export interface SEOSetting {
  path: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
  ogImage?: string;
  robots?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  avatar: string;
  role: string;
  department: string;
  permissions: string[];
}
