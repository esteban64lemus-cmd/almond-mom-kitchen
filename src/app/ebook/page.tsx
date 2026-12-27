import type { Metadata } from "next";
import { MarketingFooter, MarketingNav } from "@/components/marketing/site-chrome";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { ebookChapters, ebookExtras } from "@/content/ebook/cozy-kitchen";
import {
  EBOOK_SUBTITLE,
  EBOOK_TITLE,
  getEbookCheckoutUrl,
  getEbookPrice,
} from "@/lib/monetization";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

const description = `${EBOOK_TITLE}: ${EBOOK_SUBTITLE}. One-pot meals, morning drinks and no-bake snacks with a pantry list and a week of meal plans.`;

export const metadata: Metadata = {
  title: `${EBOOK_TITLE} ebook | ${SITE_NAME}`,
  description,
  alternates: { canonical: absoluteUrl("/ebook") },
  openGraph: {
    title: `${EBOOK_TITLE} | Almond Mom`,
    description,
    url: absoluteUrl("/ebook"),
    images: [{ url: "/images/hero.png", alt: EBOOK_TITLE }],
  },
};

export default function EbookPage() {
  const checkout = getEbookCheckoutUrl();
  const price = getEbookPrice();
  const recipeCount = ebookChapters.reduce((sum, chapter) => sum + chapter.recipes.length, 0);

  return (
    <main className="min-h-screen bg-cream text-ink">
      <MarketingNav />

      <section className="px-6 pt-28 pb-12">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[280px_1fr]">
          <div className="mx-auto flex aspect-[3/4] w-full max-w-[280px] flex-col items-center justify-center rounded-[28px] bg-gradient-to-br from-coral/25 to-sage/30 p-6 text-center shadow-[0_18px_40px_rgba(61,41,20,0.12)]">
            <span className="text-xs font-bold tracking-[0.3em] text-ink/50 uppercase">Almond Mom</span>
            <span className="mt-3 font-serif text-3xl leading-tight font-bold">{EBOOK_TITLE}</span>
            <span className="mt-2 text-sm text-ink/60">{recipeCount} warm, simple recipes</span>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.28em] text-sage uppercase">The ebook</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight font-bold md:text-5xl">
              {EBOOK_TITLE}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">
              {EBOOK_SUBTITLE}. One-pot meals, morning drinks and no-bake snacks pulled from
              Ayurveda, Chinese home cooking, Mexican kitchens and grandma&apos;s recipe box.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink/70">
              {ebookExtras.map((extra) => (
                <li key={extra}>· {extra}</li>
              ))}
            </ul>
            {checkout ? (
              <div className="mt-7 flex flex-wrap items-center gap-4">
                {price ? <span className="font-serif text-3xl font-bold">${price}</span> : null}
                <a
                  href={checkout}
                  className="inline-flex rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white"
                >
                  Get the ebook
                </a>
              </div>
            ) : (
              <p className="mt-7 text-sm font-semibold text-ink/70">
                Coming soon. Join the Sunday letter below and you&apos;ll hear first.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="px-6 pb-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-bold">What&apos;s inside</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {ebookChapters.map((chapter, index) => (
              <article key={chapter.title} className="rounded-[24px] border border-ink/10 bg-white p-6">
                <p className="text-[11px] font-bold tracking-[0.2em] text-sage uppercase">
                  Chapter {index + 1}
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold">{chapter.title}</h3>
                <p className="mt-2 text-sm text-ink/60">{chapter.blurb}</p>
                <ul className="mt-3 grid grid-cols-1 gap-1 text-sm text-ink/75 sm:grid-cols-2">
                  {chapter.recipes.map((recipe) => (
                    <li key={recipe}>{recipe}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink/50">
            Almond Mom shares traditional food knowledge for learning and joy. It isn&apos;t
            medical advice. Talk with a licensed provider about health conditions, pregnancy or
            medications.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <NewsletterForm
          source="ebook"
          heading={checkout ? "The Sunday letter" : "Get it first"}
          subcopy="One recipe, one little ritual, one honest answer, every Sunday. Free, and you'll hear first when the ebook is out."
        />
      </section>

      <MarketingFooter />
    </main>
  );
}
