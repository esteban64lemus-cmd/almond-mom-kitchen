"use client";

import { FormEvent, useState } from "react";

// Kit's public form endpoint (the same one its embed uses), so no API key is needed.
const KIT_FORM_URL = "https://app.kit.com/forms/10383413/subscriptions";

type KitResponse = {
  status?: string;
  url?: string;
  errors?: { messages?: string[] };
};

export function NewsletterForm({
  source = "site",
  heading = "Join Almond Mom",
  subcopy = "Free recipes and plain-English help, sent to your email.",
}: {
  source?: string;
  heading?: string;
  subcopy?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const form = new FormData();
      form.append("email_address", email.trim());
      const response = await fetch(KIT_FORM_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: form,
      });
      // Kit answers 200 even when it rejects a signup, so check the status field.
      const data = (await response.json()) as KitResponse;
      if (data.status === "quarantined" && data.url) {
        // Kit wants a quick "are you human" check before it adds this person.
        window.location.assign(data.url);
        return;
      }
      if (!response.ok || data.status !== "success") {
        throw new Error(data.errors?.messages?.[0] || "Could not subscribe. Please try again.");
      }
      // Best-effort backup copy that also records which page the signup came from.
      void fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
        keepalive: true,
      }).catch(() => {});
      setStatus("ok");
      setMessage("Almost done! Check your email and tap the link.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong");
    }
  }

  return (
    <div id="letter" className="scroll-mt-28 rounded-[28px] border border-sage/25 bg-sage/10 p-6 md:p-8">
      <h3 className="font-serif text-2xl font-bold text-ink">{heading}</h3>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/65">{subcopy}</p>
      <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={`newsletter-${source}`}>
          Email address
        </label>
        <input
          id={`newsletter-${source}`}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="w-full flex-1 rounded-full border border-ink/10 bg-white px-5 py-3 text-sm outline-none ring-coral/30 focus:ring-2"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-ink/90 disabled:opacity-60"
        >
          {status === "loading" ? "Joining…" : "Join the list"}
        </button>
      </form>
      {message ? (
        <p
          className={`mt-3 text-sm ${status === "error" ? "text-destructive" : "text-success"}`}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
