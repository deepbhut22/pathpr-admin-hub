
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

