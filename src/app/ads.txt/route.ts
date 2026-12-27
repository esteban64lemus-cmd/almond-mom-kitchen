import { adsTxtBody, getAdsenseClient } from "@/lib/monetization";

// Ad networks read /ads.txt to confirm which accounts may sell ads on this site.
export function GET() {
  return new Response(adsTxtBody(getAdsenseClient()), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
