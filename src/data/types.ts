export type SourceAccess =
  | { visibility: 'public'; githubUrl: string }
  | { visibility: 'private'; githubUrl?: never };

export interface PromoChannels {
  itch?: string | null;
  youtube?: string | null;
  x?: string | null;
  instagram?: string | null;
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
  galleryNote: string;
  windowLabel: string;
  liveUrl?: string;
  liveLabel?: string;
  promoChannels?: PromoChannels;
  canvasTheme?: 'sect' | 'wwf';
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
