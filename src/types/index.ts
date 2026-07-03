// =====================================================
// KAPA — TypeScript Interface Definitions
// =====================================================

export interface MediaAsset {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  blurDataUrl?: string;
}

export interface Course {
  id: string;
  slug: string;
  duration: string;
  durationShort: string;
  title: string;
  subtitle: string;
  category: 'long-term' | 'short-term' | 'weekend';
  description: string;
  image: MediaAsset;
  overview?: string;
  learningFocus?: string[];
  practicalExposure?: string;
  mentorship?: string;
  careerContext?: string;
  certificationInfo?: string;
  faqs?: FAQItem[];
  intake?: string;
  ctaLabel?: string;
}

export interface GalleryItem {
  id: string;
  image: MediaAsset;
  category?: string;
  frameNumber?: string;
}

export interface StudentWork {
  id: string;
  image: MediaAsset;
  frameNumber: string;
  studentName?: string;
  courseYear?: string;
}

export interface Testimonial {
  id: string;
  type: 'video' | 'text';
  videoUrl?: string;
  posterImage?: MediaAsset;
  quote?: string;
  author?: string;
  courseYear?: string;
  thumbnailIndex?: number;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl?: string;
  description?: string;
  url?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  handle?: string;
  icon?: string;
}

export interface NavigationItem {
  label: string;
  path: string;
  children?: NavigationItem[];
  megaMenu?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AlumniMember {
  id: string;
  image: MediaAsset;
  frameNumber: string;
}

export interface CursorState {
  x: number;
  y: number;
  type: 'default' | 'focus' | 'view' | 'play' | 'drag' | 'link' | 'cta';
  label?: string;
  isVisible: boolean;
}

export interface SiteContent {
  name: string;
  tagline: string;
  fullName: string;
  metaDescription: string;
  heroHeadline: string[];
  heroSubtext: string;
  mentorName: string;
  mentorTitle: string;
  intake: {
    year: string;
    courseLabel: string;
  };
  socialLinks: SocialLink[];
  contact: {
    social: SocialLink[];
    address?: {
      line1: string;
      line2: string;
    };
    phone?: string[];
    email?: string;
  };
}
