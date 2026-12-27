/**
 * Money settings for the Almond Mom Journal. Every value comes from an env var so nothing
 * turns on until Esteban adds his own account IDs in Vercel. Unset = feature stays hidden.
 */

/** Google AdSense publisher ID, e.g. "ca-pub-1234567890123456". */
export function getAdsenseClient(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
  if (!raw) return undefined;
  return /^ca-pub-\d{10,20}$/.test(raw) ? raw : undefined;
}

/** Google's published certification authority ID for its ads.txt line. */
const GOOGLE_TAG_ID = "f08c47fec0942fa0";

/** Body for /ads.txt. Google reads the "pub-…" form (no "ca-" prefix). */
export function adsTxtBody(client: string | undefined): string {
  if (!client) {
    return "# Almond Mom ads.txt: no ad network connected yet.\n";
  }
  const pub = client.replace(/^ca-/, "");
  return `google.com, ${pub}, DIRECT, ${GOOGLE_TAG_ID}\n`;
}

/** Checkout link for the ebook (Kit product page, or any https checkout). */
export function getEbookCheckoutUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_EBOOK_URL?.trim();
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

/** Display price for the ebook, e.g. "12". */
export function getEbookPrice(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_EBOOK_PRICE?.trim();
  return raw && /^\d{1,3}(\.\d{2})?$/.test(raw) ? raw : undefined;
}

export const EBOOK_TITLE = "The Cozy Kitchen";
export const EBOOK_SUBTITLE = "30 warm, simple recipes from old kitchen traditions";
