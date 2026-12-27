// Only same-site paths. "//evil.com", "/\evil.com" or "@evil.com" would send
// people to another site after sign-in.
export function safeNextPath(raw: string | null, fallback = "/dashboard"): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return fallback;
  }
  return raw;
}
