// Build-time metadata from GitHub for install commands and header badge.
// Falls back cleanly offline so static builds never fail without network.

const REPO = 'abdoufermat5/bayesian-ssh';
const LAST_KNOWN_VERSION = '3.0.0-rc.1';
const SEMVER_TAG_RE = /^v[0-9]+\.[0-9]+\.[0-9]+(?:[0-9A-Za-z.+-]*)?$/;

export const repoUrl = `https://github.com/${REPO}`;
export const docsRepoUrl = 'https://github.com/abdoufermat5/bssh-docs';
export const siteUrl = process.env.DOCS_SITE || 'https://bssh.abdoufermat.dev';

async function fetchGitHub<T>(path: string): Promise<T | null> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'bssh-docs',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(`https://api.github.com/${path}`, {
      headers,
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export interface RepoMeta {
  version: string;
  stars: number | null;
}

let cachedMeta: Promise<RepoMeta> | null = null;

export function getRepoMeta(): Promise<RepoMeta> {
  if (cachedMeta) return cachedMeta;
  cachedMeta = (async () => {
    const [repo, release] = await Promise.all([
      fetchGitHub<{ stargazers_count?: number }>(`repos/${REPO}`),
      fetchGitHub<{ tag_name?: string }>(`repos/${REPO}/releases/latest`),
    ]);

    const rawTag = release?.tag_name;
    const version =
      typeof rawTag === 'string' && SEMVER_TAG_RE.test(rawTag)
        ? rawTag.slice(1)
        : LAST_KNOWN_VERSION;
    const stars =
      typeof repo?.stargazers_count === 'number' && repo.stargazers_count >= 0
        ? repo.stargazers_count
        : null;

    return { version, stars };
  })();
  return cachedMeta;
}
