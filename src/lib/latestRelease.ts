import { createResource, type InitializedResource } from "solid-js";

export const REPO = 'camwhi-te/jex';
export const REPO_URL = `https://github.com/${REPO}`;

export type Release = { tag: string; url: string };

// Used until the GitHub API responds, or if it fails (e.g. rate limited).
const FALLBACK: Release = { tag: 'v4.0.8', url: `${REPO_URL}/releases/latest` };

async function fetchLatestRelease(): Promise<Release> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return FALLBACK;
    const data = await res.json();
    if (typeof data?.tag_name !== 'string') return FALLBACK;
    return { tag: data.tag_name, url: data.html_url ?? FALLBACK.url };
  } catch {
    return FALLBACK;
  }
}

// Fetch once and share across every component that shows the version.
let shared: InitializedResource<Release> | undefined;

export function useLatestRelease() {
  if (!shared) [shared] = createResource(fetchLatestRelease, { initialValue: FALLBACK });
  return shared;
}
