import { useEffect, useState } from 'react';
import { ArrowUpRight, GitBranch, Star, ChevronDown } from 'lucide-react';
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
  const [showRepos, setShowRepos] = useState(false);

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
    <div className="mt-10 border-y border-[var(--border-subtle)] py-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <GithubIcon className="w-4 h-4 text-[var(--text-primary)] shrink-0" />
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className="font-display font-semibold text-[var(--text-primary)]">
              GitHub @{PROFILE.githubHandle}
            </span>
            <span className="text-[var(--border-strong)]">·</span>
            <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {stats.live
                ? `${stats.publicRepos} public repos · ${stats.followers} followers`
                : 'Open-source AI, Data & Robotics repositories'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {stats.repos.length > 0 && (
            <button
              type="button"
              onClick={() => setShowRepos((v) => !v)}
              className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <span>{showRepos ? 'Hide' : 'Recent repos'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showRepos ? 'rotate-180' : ''}`}
              />
            </button>
          )}
          <a
            href={`${PROFILE.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--accent)] hover:underline"
          >
            All Repositories
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {showRepos && stats.repos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
          {stats.repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors group flex flex-col justify-between gap-2"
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
