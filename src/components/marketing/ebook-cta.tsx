import Link from "next/link";
import { EBOOK_SUBTITLE, EBOOK_TITLE } from "@/lib/monetization";

/** Small card that points readers to the ebook page. */
export function EbookCta() {
  return (
    <div className="grid items-center gap-6 rounded-[24px] border border-ink/10 bg-white p-6 sm:grid-cols-[120px_1fr]">
      <div className="mx-auto flex aspect-[3/4] w-[120px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-coral/25 to-sage/25 p-3 text-center">
        <span className="font-serif text-lg leading-tight font-bold">{EBOOK_TITLE}</span>
      </div>
      <div>
        <p className="text-[11px] font-bold tracking-[0.2em] text-sage uppercase">The ebook</p>
        <h3 className="mt-1 font-serif text-xl font-bold">Love the free recipes? There&apos;s a whole book.</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/65">
          {EBOOK_SUBTITLE}, with a pantry list and a week of meal plans.
        </p>
        <Link
          href="/ebook"
          className="mt-4 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-bold text-white"
        >
          See what&apos;s inside
        </Link>
      </div>
    </div>
  );
}
