// ─────────────────────────────────────────────
//  Core Domain Types
// ─────────────────────────────────────────────

export type ProjectCategory = "All" | "AI/ML" | "Data Science" | "Fullstack";

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  image_url: string;
  tags: string[];
  live_url?: string;
  repo_url?: string;
  featured: boolean;
  created_at: string; // ISO date string
}

// ─────────────────────────────────────────────
//  GitHub API Types
// ─────────────────────────────────────────────

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

// ─────────────────────────────────────────────
//  Chat / Gemini AI Types
// ─────────────────────────────────────────────

export type ChatRole = "user" | "model";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  history: Array<{ role: ChatRole; parts: string }>;
}

export interface ChatResponse {
  reply: string;
  error?: string;
}

// ─────────────────────────────────────────────
//  Firebase / Auth Types
// ─────────────────────────────────────────────

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
}

// ─────────────────────────────────────────────
//  UI / Component Prop Types
// ─────────────────────────────────────────────

export interface ProjectCardProps {
  project: Project;
  index: number;
}

export interface FilterTabsProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
}

export interface SkeletonLoaderProps {
  count?: number;
}

export interface NavbarProps {
  transparent?: boolean;
}
