/**
 * Kit (formerly ConvertKit) sync for the Sunday letter. Free plan covers up to
 * 10,000 subscribers. Needs KIT_API_KEY (v4) and KIT_FORM_ID in Vercel; without
 * them signups still land in Supabase and this does nothing.
 */
const KIT_API = "https://api.kit.com/v4";

export type KitResult = "skipped" | "ok" | "failed";

export async function addToKit(
  email: string,
  options: { referrer?: string; fetchImpl?: typeof fetch } = {},
): Promise<KitResult> {
  const apiKey = process.env.KIT_API_KEY?.trim();
  const formId = process.env.KIT_FORM_ID?.trim();
  if (!apiKey || !formId || !/^\d+$/.test(formId)) return "skipped";

  const doFetch = options.fetchImpl ?? fetch;
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Kit-Api-Key": apiKey,
  };

  try {
    // Kit needs the subscriber to exist before it can be added to a form.
    const created = await doFetch(`${KIT_API}/subscribers`, {
      method: "POST",
      headers,
      body: JSON.stringify({ email_address: email }),
    });
    if (!created.ok) return "failed";

    const added = await doFetch(`${KIT_API}/forms/${formId}/subscribers`, {
      method: "POST",
      headers,
      body: JSON.stringify({ email_address: email, referrer: options.referrer ?? null }),
    });
    return added.ok ? "ok" : "failed";
  } catch {
    return "failed";
  }
}
