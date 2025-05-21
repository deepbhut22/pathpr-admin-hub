
export enum DrawType {
  EXPRESS_ENTRY = 'Express Entry',
  PROVINCIAL = 'Provincial'
}

export interface RecentDraw {
  id: string;
  number: number;
  date: string;
  type: string;
  invitations: number;
  crsCutOff: number;
  drawType: DrawType;
  sourceURL: string;
}

export type NewsCategory = 'federal' | 'provincial' | 'policy' | 'education' | 'general';

export interface News {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  imageUrl: string;
  source: string;
  category: NewsCategory;
  isDisplayed: boolean;
}

export interface ConsultationFee {
  serviceName: string;
  cost: number;
  duration: string;
}

export interface Consultant {
  _id: string;
  category: string;
  businessName: string;
  logoUrl: string;
  fullName: string;
  shortBio: string;
  about: string;
  officeAddress: string;
  city: string;
  serviceAreas: string[];
  membershipNumber: string;
  licenseStatus: string;
  licenseExpiry: string;
  phoneNumber: string;
  emailAddress: string;
  websiteUrl: string;
  contactPersonName: string;
  contactPersonPhone: string;
  contactPersonEmail: string;
  deliveryEmail: string;
  languagesSpoken: string[];
  starRating: number;
  totalNumberOfReviews: number;
  testimonials: string[];
  areasOfExpertise: string[];
  consultationFees: ConsultationFee[];
  serviceStartsFrom: number;
  isFeatured: boolean;
  level: 1 | 2 | 3;
}

export interface ProvinceData {
  name: string;
  count: number;
}

export interface MonthlyUserData {
  month: string;
  users: number;
}

export interface UserPerProvince {
  name: string;
  count: number;
}

export interface UserWeeklyGrowth {
  week: string;
  users: number;
}

export interface DashboardData {
  totalUsers: number;
  usersInLast24Hours: number;
  usersInLast30Days: number;
  consultancyPreBookings: number;
  monthlyUserGrowth: MonthlyUserData[];
  userWeeklyGrowth: UserWeeklyGrowth[];
  userPerProvince: UserPerProvince[];
}


// — Supporting types for structured embeds —
export interface TableData {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ImageData {
  src: string;               // image URL
  alt: string;               // alt text for accessibility & SEO
  caption?: string;
  position?: 'left' | 'center' | 'right';
}

export interface VideoData {
  url: string;               // embed URL or direct link
  type: 'youtube' | 'vimeo' | 'mp4';
  caption?: string;
}

// — Main blog post type —
export interface BlogPostNew {
  _id: string;                // renamed from _id for clarity
  slug: string;              // “how-to-immigrate-to-canada”
  title: string;
  author: {
    // id: string;
    name: string;
    avatarUrl?: string;
  };
  thumbnailUrl: string;      // explicit URL field
  excerpt: string;           // short summary for listings
  content: string;           // markdown or HTML
  categories: string[];      // allow multiple
  tags?: string[] | '';           // for finer filtering
  tableData?: TableData[] | '';
  imageData?: ImageData[] | '';
  videoData?: VideoData[] | '';

  // publishing & workflow
  status: 'draft' | 'published' | 'archived';
  readingTime?: number;      // in minutes

  // timestamps
  createdAt: string;         // ISO date string
  updatedAt: string;         // ISO date string
  publishedAt?: string;      // ISO date string when status = published

  // SEO / social share
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    metaKeywords?: string[];
    openGraphImageUrl?: string;
  };
  isFeatured: boolean;
}
