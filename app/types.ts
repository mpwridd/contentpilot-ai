export type Tone = "professional" | "casual" | "persuasive" | "humorous" | "technical";

export type ContentFormat = "listicle" | "how-to" | "guide" | "opinion";

export type SocialPlatform = "twitter" | "linkedin" | "instagram" | "tiktok";

export type EmailType = "cold-outreach" | "follow-up" | "newsletter" | "promo";

export type AdPlatform = "google" | "facebook" | "instagram";

export type ContentStatus = "draft" | "scheduled" | "published";

export type ContentType = "blog" | "social" | "email" | "ad";

export interface GeneratedContent {
  id: string;
  type: ContentType;
  title: string;
  body: string;
  tone: Tone;
  createdAt: string;
  favorite: boolean;
  metadata: Record<string, string | number | boolean | string[]>;
}

export interface BlogFormData {
  title: string;
  topic: string;
  keywords: string[];
  tone: Tone;
  wordCount: number;
  format: ContentFormat;
}

export interface SocialFormData {
  platform: SocialPlatform;
  topic: string;
  tone: Tone;
  hashtags: string[];
  useEmojis: boolean;
  threadCount: number;
}

export interface EmailFormData {
  subject: string;
  topic: string;
  tone: Tone;
  emailType: EmailType;
  cta: string;
}

export interface AdFormData {
  platform: AdPlatform;
  product: string;
  tone: Tone;
  headlineCount: number;
  descriptionCount: number;
}

export interface CalendarEvent {
  id: string;
  date: string;
  title: string;
  type: ContentType;
  status: ContentStatus;
  platform?: SocialPlatform;
  notes?: string;
}

export interface ContentStats {
  totalGenerated: number;
  totalFavorites: number;
  generatedThisWeek: number;
}
