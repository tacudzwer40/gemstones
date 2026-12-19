export type StoneCategory = "gemstones" | "gold";

export type StoneAvailability = "In Stock" | "Limited" | "By Allocation";

export interface StoneSpec {
  label: string;
  value: string;
}

export interface StoneRecord {
  id: string;
  slug: string;
  name: string;
  category: StoneCategory;
  type: string;
  purity: string;
  origin: string;
  availability: StoneAvailability;
  priceIndicator: string;
  gradient: string;
  imageUrl?: string;
  summary: string;
  investmentThesis: string;
  specs: StoneSpec[];
  featured: boolean;
  published: boolean;
  viewsCount: number;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = "admin" | "member";
export type MemberStatus = "active" | "suspended" | "permanently_removed";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  country: string;
  communityMember: boolean;
  joinedCommunityAt?: string;
  status: MemberStatus;
  notes?: string;
  createdAt: string;
  lastActiveAt: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  country: string;
  communityMember: boolean;
  joinedCommunityAt?: string;
  status: MemberStatus;
  notes?: string;
  createdAt: string;
  lastActiveAt: string;
}

export interface PermanentBanRecord {
  id: string;
  email: string;
  name?: string;
  reason: string;
  removedBy: string;
  removedAt: string;
  permanent: true;
}

export interface CommunityComment {
  id: string;
  authorId: string;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
}

export type PostTopic =
  | "Official Update"
  | "Gemstones"
  | "Market"
  | "Strategy"
  | "Gold";

export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorInitials: string;
  authorEmail: string;
  authorRole: "admin" | "member";
  topic: PostTopic;
  title?: string;
  content: string;
  pinned: boolean;
  isOfficialUpdate: boolean;
  likesCount: number;
  likedByEmails: string[];
  comments: CommunityComment[];
  createdAt: string;
}

export type InquiryKind = "investment" | "contact";
export type InquiryStatus = "new" | "in_review" | "contacted" | "archived";

export interface InquiryRecord {
  id: string;
  kind: InquiryKind;
  name: string;
  email: string;
  country?: string;
  stoneSlug?: string;
  stoneName?: string;
  amount?: string;
  subject?: string;
  message: string;
  status: InquiryStatus;
  assignedAdmin?: 1 | 2;
  createdAt: string;
}

export interface PrivateMessageRecord {
  id: string;
  toEmail: string;
  fromLabel: string;
  sentByAdminEmail: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export type InteractionEventType =
  | "page_view"
  | "stone_view"
  | "community_join"
  | "community_post"
  | "community_comment"
  | "community_like"
  | "community_share"
  | "investment_request"
  | "contact_inquiry"
  | "geo_blocked";

export interface InteractionEvent {
  id: string;
  type: InteractionEventType;
  label: string;
  path: string;
  country: string;
  visitorId: string;
  createdAt: string;
}

export interface DailyMetric {
  date: string;
  views: number;
  interactions: number;
  joins: number;
  blocked: number;
}

export interface AnalyticsState {
  uniqueVisitorIds: string[];
  totalPageViews: number;
  totalInteractions: number;
  totalGeoBlocked: number;
  interactionsByType: Record<InteractionEventType, number>;
  blockedByCountry: Record<string, number>;
  daily: DailyMetric[];
  recentEvents: InteractionEvent[];
  simulatedJoins?: number;
  interactionsSinceSimulation?: number;
  lastSimulationAt?: string;
}

export interface SiteSettings {
  siteName: string;
  announcementEnabled: boolean;
  announcementText: string;
  maintenanceMode: boolean;
  communityOpen: boolean;
  geoBlockingEnabled: boolean;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  publicWebsiteUrl: string;
  movedToUrl: string;
}

export interface AuditLogRecord {
  id: string;
  actorEmail: string;
  action: string;
  target: string;
  details?: string;
  createdAt: string;
}

export interface StoreDatabase {
  stones: StoneRecord[];
  users: UserRecord[];
  permanentBans: PermanentBanRecord[];
  posts: CommunityPost[];
  inquiries: InquiryRecord[];
  messages: PrivateMessageRecord[];
  analytics: AnalyticsState;
  settings: SiteSettings;
  auditLogs: AuditLogRecord[];
}
