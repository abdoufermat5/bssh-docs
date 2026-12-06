// What the docs show about the bayesian-ssh repository, read from GitHub once per build:
// the latest release (for install commands) and the star count (in the header). The site
// rebuilds daily, so both stay current. Without network, the build falls back to the last
// known release and shows no count.

const REPO = 'abdoufermat5/bayesian-ssh';
/** Used only when GitHub can't be reached. */
const LAST_KNOWN_VERSION = '2.18.3';
const SEMVER_TAG_RE = /^v[0-9]+\.[0-9]+\.[0-9]+(?:[0-9A-Za-z.+-]*)?$/;

async function get(path) {
	const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'bssh-docs' };
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	const res = await fetch(`https://api.github.com/${path}`, {
		headers,
		signal: AbortSignal.timeout(8000),
	});
	if (!res.ok) throw new Error(`GitHub ${path}: ${res.status}`);
	return res.json();
}

const [repo, release] = await Promise.allSettled([
	get(`repos/${REPO}`),
	get(`repos/${REPO}/releases/latest`),
]);

export const repoUrl = `https://github.com/${REPO}`;
/** Latest release without the leading `v`, e.g. `2.18.2`. */
const rawTag = release.status === 'fulfilled' ? release.value?.tag_name : null;
export const latestVersion =
	typeof rawTag === 'string' && SEMVER_TAG_RE.test(rawTag) ? rawTag.slice(1) : LAST_KNOWN_VERSION;
/** Stars on GitHub, or `null` when unknown. */
const rawStars = repo.status === 'fulfilled' ? repo.value?.stargazers_count : null;
export const stars = Number.isInteger(rawStars) && rawStars >= 0 ? rawStars : null;

if (release.status === 'rejected' || repo.status === 'rejected') {
	console.warn(`[github] using fallbacks: ${[release, repo].find((r) => r.status === 'rejected').reason}`);
}
