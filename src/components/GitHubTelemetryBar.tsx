import { useEffect, useState } from 'react';
import { ArrowUpRight, GitBranch, Star, Activity } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';

interface RepoSummary {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

interface GitHubStats {
  publicRepos: number;
  followers: number;
  repos: RepoSummary[];
  live: boolean;
}

const FALLBACK_STATS: GitHubStats = {
  publicRepos: 15,
  followers: 10,
  repos: [],
  live: false,
};

export function GitHubTelemetryBar() {
  const [stats, setStats] = useState<GitHubStats>(FALLBACK_STATS);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubHandle}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubHandle}/repos?sort=updated&per_page=4`,
            { signal: controller.signal }
          ),
        ]);
        if (!userRes.ok || !reposRes.ok) return;
        const user = await userRes.json();
        const repos = await reposRes.json();
        if (!active || !Array.isArray(repos)) return;

        setStats({
          publicRepos: typeof user.public_repos === 'number' ? user.public_repos : FALLBACK_STATS.publicRepos,
          followers: typeof user.followers === 'number' ? user.followers : FALLBACK_STATS.followers,
          repos: repos.slice(0, 4).map((r: RepoSummary) => ({
            name: r.name,
            html_url: r.html_url,
            language: r.language,
            stargazers_count: r.stargazers_count ?? 0,
            updated_at: r.updated_at,
          })),
          live: true,
        });
      } catch {
        // Fallback quietly when offline or rate-limited
      }
    }

    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <div className="mt-8 surface-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)]">
            <GithubIcon className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-sm text-[var(--text-primary)]">
                Live GitHub Telemetry
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] px-2 py-0.5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)]">
                <Activity className="w-2.5 h-2.5" />
                {stats.live ? 'API SYNCED' : `@${PROFILE.githubHandle}`}
              </span>
            </div>
            <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {stats.live
                ? `${stats.publicRepos} Public Repositories · ${stats.followers} Followers · Open Source & Academic Engineering`
                : `Explore repositories, AI pipelines, and ROS2/Embedded codebases on GitHub`}
            </p>
          </div>
        </div>

        <a
          href={`${PROFILE.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-border)] font-mono-tech text-xs text-[var(--text-primary)] transition-colors"
        >
          View All Repos
          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
        </a>
      </div>

      {stats.repos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
          {stats.repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] transition-colors group flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate">
                  <GitBranch className="w-3 h-3 shrink-0 text-[var(--text-muted)]" />
                  <span className="truncate">{repo.name}</span>
                </span>
                <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
              </div>
              <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)]">
                <span>{repo.language ?? 'Code'}</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="w-2.5 h-2.5" />
                  {repo.stargazers_count}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
