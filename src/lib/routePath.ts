export function serviceSlugFromPath(path: string): string | undefined {
  return /^\/services\/([^/]+)$/.exec(path)?.[1]
}
