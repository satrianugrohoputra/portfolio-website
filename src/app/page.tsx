import { Suspense } from "react";
import { ArrowRight, Download, Github, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { CURATED_PROJECTS } from "@/data/projects";
import { getPinnedRepos } from "@/lib/github";
import ProjectShowcase from "@/components/ProjectShowcase";
import GitHubActivity from "@/components/GitHubActivity";
import SkeletonLoader from "@/components/SkeletonLoader";
import { GitHubRepo } from "@/types";

// ── ISR: revalidate every hour ──────────────────────────────────────────────
export const revalidate = 3600;

// ── Sub-components (Server) ──────────────────────────────────────────────────

async function LiveRepos() {
  let repos: GitHubRepo[] = [];
  try {
    repos = await getPinnedRepos(6);
  } catch {
    // Graceful degradation — GitHub API might rate-limit in CI/preview
    repos = [];
  }
  return <GitHubActivity repos={repos} />;
}

// ── Stats data ───────────────────────────────────────────────────────────────

const STATS = [
  { value: "3+", label: "Years exp." },
  { value: "20+", label: "Projects" },
  { value: "10k+", label: "GitHub stars" },
];

const TECH_BADGES = [
  "Next.js", "TypeScript", "Python", "React",
  "TensorFlow", "FastAPI", "Firebase", "GCP",
];

// ── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">

      {/* ── HERO SECTION ─────────────────────────────────────────────────── */}
      <section className="relative space-y-8 pt-6">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-medium text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          Available for freelance & full-time roles
        </div>

        {/* Headline */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">
            <span className="text-white">Building </span>
            <span className="text-gradient">intelligent</span>
            <br />
            <span className="text-white">systems </span>
            <span className="text-gradient">at scale</span>
          </h1>
          <p className="text-base sm:text-lg text-surface-muted leading-relaxed max-w-2xl">
            I&apos;m <span className="text-white font-medium">Satria Nugroho Putra</span> — a
            full-stack engineer & AI/ML practitioner crafting production-grade
            software with modern tooling, clean architecture, and a passion for
            developer experience.
          </p>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-surface-muted">
          <MapPin className="w-4 h-4" />
          Jakarta, Indonesia · Open to remote
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 rounded-xl transition-all duration-200 shadow-glow-sm hover:shadow-glow"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white border border-surface-border hover:border-brand-500/50 rounded-xl transition-all duration-200 hover:bg-white/5"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
          <a
            href="https://github.com/satrianugrohoputra"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-surface-muted hover:text-white border border-surface-border hover:border-surface-muted/40 rounded-xl transition-all duration-200 hover:bg-white/5"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 pt-2">
          {TECH_BADGES.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-surface-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-3 gap-6 sm:gap-10 max-w-sm">
        {STATS.map(({ value, label }) => (
          <div key={label} className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-white">{value}</p>
            <p className="text-xs text-surface-muted">{label}</p>
          </div>
        ))}
      </section>

      {/* ── DIVIDER ──────────────────────────────────────────────────────── */}
      <div className="h-px bg-gradient-to-r from-transparent via-surface-border to-transparent" />

      {/* ── CURATED PROJECTS (Client — filter + search) ───────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-400" />
          <h2 className="text-lg font-semibold text-white">Featured Projects</h2>
        </div>
        <ProjectShowcase projects={CURATED_PROJECTS} />
      </section>

      {/* ── DIVIDER ──────────────────────────────────────────────────────── */}
      <div className="h-px bg-gradient-to-r from-transparent via-surface-border to-transparent" />

      {/* ── LIVE GITHUB REPOS (SSR + Suspense) ───────────────────────────── */}
      <Suspense fallback={<SkeletonLoader count={6} />}>
        <LiveRepos />
      </Suspense>

    </div>
  );
}
