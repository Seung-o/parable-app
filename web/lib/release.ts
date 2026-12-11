const REPO = "Seung-o/parable-app";

export const RELEASES_URL = `https://github.com/${REPO}/releases`;
export const LATEST_RELEASE_URL = `${RELEASES_URL}/latest`;
export const CHECKSUMS_URL = `${LATEST_RELEASE_URL}/download/SHA256SUMS`;

/** The updater manifest every release ships; read it instead of the rate-limited GitHub API. */
const MANIFEST_URL = `${LATEST_RELEASE_URL}/download/latest.json`;
const VERSION = /^\d+\.\d+\.\d+$/;

export type Release = {
  version: string;
  dmgUrl: string;
  notesUrl: string;
};

export async function getLatestRelease(): Promise<Release | null> {
  try {
    const res = await fetch(MANIFEST_URL, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    const version = (data as { version?: unknown })?.version;
    if (typeof version !== "string" || !VERSION.test(version)) return null;
    return {
      version,
      dmgUrl: `${RELEASES_URL}/download/v${version}/Parable_${version}_aarch64.dmg`,
      notesUrl: `${RELEASES_URL}/tag/v${version}`,
    };
  } catch {
    return null;
  }
}
