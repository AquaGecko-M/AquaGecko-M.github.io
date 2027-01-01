export type SourceAccess =
  | { visibility: 'public'; githubUrl: string }
  | { visibility: 'private'; githubUrl?: never };

export interface PromoChannels {
  itch?: string | null;
  youtube?: string | null;
  x?: string | null;
  instagram?: string | null;
  tiktok?: string | null;
}

export interface GameBuild {
  label: string;
  platform: string;
  version: string;
  size: string;
  url: string;
  primary?: boolean;
}

export interface SystemSpecRow {
  label: string;
  value: string;
}

interface BaseProject {
  slug: string;
  index: string;
  kind: 'game' | 'system';
  title: string;
  category: string;
  status: string;
  statusTone: 'progress' | 'live' | 'soon';
  platforms: string;
  oneLiner: string;
  whyMade?: string;
  myPart?: string;
  hardestProblem?: string;
  highlights?: string[];
  tools: string[];
  windowLabel: string;
  liveUrl?: string;
  liveLabel?: string;
  builds?: GameBuild[];
  buildNote?: string;
  promoChannels?: PromoChannels;
  mediaCaptions?: Record<string, string>;
  systemSpecs?: SystemSpecRow[];
  canvasTheme?: 'sect' | 'wwf' | 'mahjong';
}

export type ShowcaseProject = BaseProject & SourceAccess;

export interface InvolvementItem {
  title: string;
  period: string;
  summary: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface CraftGroup {
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export interface NowItem {
  kicker: string;
  title: string;
  detail: string;
}
