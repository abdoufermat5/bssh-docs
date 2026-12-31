// Build-time metadata from GitHub for install commands and header badge.
// Falls back cleanly offline so static builds never fail without network.

const REPO = 'abdoufermat5/bayesian-ssh';
const LAST_KNOWN_VERSION = '3.0.0';
const SEMVER_TAG_RE = /^v[0-9]+\.[0-9]+\.[0-9]+(?:[0-9A-Za-z.+-]*)?$/;

function parseCoreSemver(v: string): [number, number, number] {
  const [core] = v.split('-', 1);
  const parts = core.split('.').map((n) => Number.parseInt(n, 10) || 0);
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
}

function isNewerOrEqual(candidate: string, baseline: string): boolean {
  const a = parseCoreSemver(candidate);
  const b = parseCoreSemver(baseline);
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i];
  }
  // Prefer stable over prerelease for identical major.minor.patch
  const aPre = candidate.includes('-');
  const bPre = baseline.includes('-');
  if (aPre !== bPre) return !aPre;
  return true;
}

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
}

let cachedMeta: Promise<RepoMeta> | null = null;

export function getRepoMeta(): Promise<RepoMeta> {
  if (cachedMeta) return cachedMeta;
  cachedMeta = (async () => {
    const release = await fetchGitHub<{ tag_name?: string }>(`repos/${REPO}/releases/latest`);

    const rawTag = release?.tag_name;
    const fetched =
      typeof rawTag === 'string' && SEMVER_TAG_RE.test(rawTag) ? rawTag.slice(1) : null;
    const version =
      fetched && isNewerOrEqual(fetched, LAST_KNOWN_VERSION) ? fetched : LAST_KNOWN_VERSION;

    return { version };
  })();
  return cachedMeta;
}
