/**
 * The path the site is served under. Empty locally; "/Personal-Website" on GitHub
 * Pages, set at build time by the deploy workflow. `<Link>` adds it by itself;
 * everything else that points at a file in public/ goes through `asset()`.
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE}${path}`;
