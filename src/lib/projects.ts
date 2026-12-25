export type ProjectCategory = 'video' | 'thumbnails' | 'web';

export interface ProjectThumbnail {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProjectVideo {
  mp4?: string;
  webm?: string;
  poster?: string;
}

export interface ProjectBeforeAfter {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
}

export interface ProjectLighthouse {
  performance?: number;
  accessibility?: number;
  seo?: number;
  bestPractices?: number;
}

export interface ProjectWeb {
  desktop: string;
  desktopWidth: number;
  desktopHeight: number;
  desktopAlt: string;
  mobile: string;
  mobileWidth: number;
  mobileHeight: number;
  mobileAlt: string;
  liveUrl?: string | null;
  lighthouse?: ProjectLighthouse | null;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: number;
  type: 'SPEC' | 'CLIENT';
  conceptLabel?: 'Concept' | 'Redesign' | null;
  placeholder?: boolean;
  aspectRatio: '16/9' | '4/5' | '1/1';
  thumbnail: ProjectThumbnail;
  note: string;
  summary: string;
  deliverables: string[];
  video?: ProjectVideo;
  beforeAfter?: ProjectBeforeAfter;
  web?: ProjectWeb;
}
