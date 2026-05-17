import { GitHubRepo } from "@/types";
import { Star, GitFork, ExternalLink, Code2 } from "lucide-react";

interface GitHubActivityProps {
  repos: GitHubRepo[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "bg-blue-400",
  JavaScript: "bg-yellow-400",
  Python: "bg-green-400",
  Rust: "bg-orange-500",
  Go: "bg-cyan-400",
  "C++": "bg-pink-500",
  default: "bg-surface-muted",
};

export default function GitHubActivity({ repos }: GitHubActivityProps) {
  if (repos.length === 0) return null;

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-brand-400" />
          <h2 className="text-lg font-semibold text-white">Live GitHub Activity</h2>
        </div>
        <a
          href="https://github.com/satrianugrohoputra"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm text-surface-muted hover:text-brand-400 transition-colors"
        >
          View all <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-4 rounded-xl border border-surface-border bg-surface-card hover:border-brand-500/40 hover:bg-surface-card/80 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-medium text-white group-hover:text-brand-300 transition-colors line-clamp-1">
                {repo.name}
              </h3>
              <ExternalLink className="w-3.5 h-3.5 text-surface-muted flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <p className="text-xs text-surface-muted mt-1.5 line-clamp-2 leading-relaxed min-h-[2.5rem]">
              {repo.description ?? "No description provided."}
            </p>

            <div className="flex items-center gap-4 mt-3">
              {repo.language && (
                <span className="flex items-center gap-1.5 text-xs text-surface-muted">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      LANGUAGE_COLORS[repo.language] ?? LANGUAGE_COLORS.default
                    }`}
                  />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1 text-xs text-surface-muted">
                <Star className="w-3 h-3" />
                {repo.stargazers_count}
              </span>
              <span className="flex items-center gap-1 text-xs text-surface-muted">
                <GitFork className="w-3 h-3" />
                {repo.forks_count}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
