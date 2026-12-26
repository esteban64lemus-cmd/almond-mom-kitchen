/**
 * Kit (formerly ConvertKit) sync for the Sunday letter. Free plan covers up to
 * 10,000 subscribers. Only KIT_FORM_ID is required: signups go through the form's
 * public subscribe address, the same one Kit's own embed code uses. KIT_API_KEY (v4)
 * is optional. Without a form ID, signups still land in Supabase and this does nothing.
 */
const KIT_API = "https://api.kit.com/v4";
const KIT_FORMS = "https://app.kit.com/forms";

export type KitResult = "skipped" | "ok" | "failed";

export async function addToKit(
  email: string,
  options: { referrer?: string; fetchImpl?: typeof fetch } = {},
): Promise<KitResult> {
  const apiKey = process.env.KIT_API_KEY?.trim();
  const formId = process.env.KIT_FORM_ID?.trim();
  if (!formId || !/^\d+$/.test(formId)) return "skipped";

  const doFetch = options.fetchImpl ?? fetch;

  if (!apiKey) {
    // Public form subscribe: no secret needed, Kit sends its own confirm email.
    try {
      const res = await doFetch(`${KIT_FORMS}/${formId}/subscriptions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email_address: email }),
      });
      return res.ok ? "ok" : "failed";
    } catch {
      return "failed";
    }
  }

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
