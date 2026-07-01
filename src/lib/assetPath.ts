const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix public asset paths for GitHub Pages subpath hosting. */
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!basePath) return path;
  if (path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}
