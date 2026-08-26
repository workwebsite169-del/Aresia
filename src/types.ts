export type ProjectType = 'website' | 'webapp' | 'mobile' | 'game' | 'ai_app' | 'blank';

export type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'error';

export type DevicePreviewMode = 'desktop' | 'tablet' | 'mobile' | 'responsive';

export type WorkspaceTab =
  | 'preview'
  | 'code'
  | 'visual'
  | 'assets'
  | 'database'
  | 'game'
  | 'settings'
  | 'publish'
  | 'versions';

export interface ProjectFile {
  id: string;
  path: string;
  name: string;
  type: 'html' | 'css' | 'javascript' | 'typescript' | 'json' | 'markdown' | 'svg';
  content: string;
  isEntry?: boolean;
}

export interface ProjectAsset {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'icon' | 'font' | 'audio';
  size?: string;
  createdAt: number;
}

export interface DatabaseTable {
  id: string;
  name: string;
  columns: { key: string; name: string; type: 'string' | 'number' | 'boolean' | 'date' }[];
  records: Record<string, any>[];
}

export interface VersionSnapshot {
  id: string;
  timestamp: number;
  label: string;
  files: ProjectFile[];
  summary?: string;
}

export interface ProjectSettings {
  title: string;
  description: string;
  direction: 'rtl' | 'ltr';
  primaryColor: string;
  fontFamily: string;
  viewportMeta: string;
  customDomain?: string;
  enableAnalytics?: boolean;
  pwaEnabled?: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  type: ProjectType;
  createdAt: number;
  updatedAt: number;
  status: 'draft' | 'published';
  publishedUrl?: string;
  files: ProjectFile[];
  assets: ProjectAsset[];
  database: DatabaseTable[];
  settings: ProjectSettings;
  versionHistory: VersionSnapshot[];
  thumbnail?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'astrea';
  text: string;
  timestamp: number;
  modifiedFiles?: string[];
  isThinking?: boolean;
  error?: boolean;
}

export interface Template {
  id: string;
  title: string;
  type: ProjectType;
  category: string;
  description: string;
  badge: string;
  promptExample: string;
  files: ProjectFile[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'developer' | 'creator' | 'pro';
  createdAt: number;
}

