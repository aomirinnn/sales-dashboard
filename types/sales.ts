export type Channel = "Shopee Live" | "TikTok Live" | "Affiliate TikTok";

export interface SaleRow {
  date: string;       // ISO date string e.g. "2024-01-15"
  channel: Channel;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_sales: number;
}

export interface ImportRecord {
  id: string;
  imported_at: string;
  filename: string;
  row_count: number;
}

export type TimeFilter = "daily" | "weekly" | "monthly" | "custom";

export interface DateRange {
  from: string;
  to: string;
}

export const CHANNEL_COLORS: Record<Channel, string> = {
  "Shopee Live": "#FF5722",
  "TikTok Live": "#FE2C55",
  "Affiliate TikTok": "#8B5CF6",
};

export const CHANNEL_BG: Record<Channel, string> = {
  "Shopee Live": "#FFF3F0",
  "TikTok Live": "#FFF0F3",
  "Affiliate TikTok": "#F5F0FF",
};
