import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingFooter, MarketingNav } from "@/components/marketing/site-chrome";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { ConversionCta } from "@/components/marketing/conversion-cta";
import { SEOHandler } from "@/components/global/SEO-Handler";
import { InlineMarkdown } from "@/components/marketing/inline-markdown";
import { AdSlot } from "@/components/marketing/ad-slot";
import { EbookCta } from "@/components/marketing/ebook-cta";
import { getAllJournalSlugs, getJournalPost, journalPosts } from "@/content/journal/posts";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllJournalSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return { title: "Article not found" };

  const title = `${post.title} | Almond Mom Journal`;
  return {
    title,
    description: post.description,
    alternates: { canonical: absoluteUrl(`/journal/${post.slug}`) },
    openGraph: {
      title,
      description: post.description,
      url: absoluteUrl(`/journal/${post.slug}`),
      siteName: SITE_NAME,
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.heroImage, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.description,
      images: [post.heroImage],
    },
  };
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const related = journalPosts.filter((entry) => entry.slug !== post.slug).slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: [post.heroImage],
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: "Esteban Lemus",
      url: "https://esteban.almondmom.online",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
    mainEntityOfPage: absoluteUrl(`/journal/${post.slug}`),
    keywords: post.tags.join(", "),
  };

  return (
    <main className="min-h-screen bg-cream text-ink">
      <SEOHandler schemaData={schema} />
      <MarketingNav />

      <article className="px-6 pt-28 pb-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold tracking-[0.28em] text-sage uppercase">
            Almond Mom · Health Journal
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight font-bold md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink/65">{post.description}</p>
          <p className="mt-4 text-xs font-medium text-ink/45">
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}{" "}
            · {post.readingMinutes} min read
          </p>
        </div>

        <div className="relative mx-auto mt-10 aspect-[16/9] max-w-4xl overflow-hidden rounded-[28px]">
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 900px) 100vw, 900px"
            priority
          />
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-10">
          {post.sections.map((section, index) => (
            <section key={section.heading}>
              {index === 2 ? <AdSlot /> : null}
              <h2 className="font-serif text-2xl font-bold md:text-3xl">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="mt-4 text-base leading-relaxed text-ink/75">
                  <InlineMarkdown text={paragraph} />
                </p>
              ))}
            </section>
          ))}

          <EbookCta />

          <ConversionCta
            source={`journal-${post.slug}`}
            headline="Cook the idea"
            body="Shop almond mom recipes with affiliate ingredient links, or open the app for Fridge Rescue and grocery upgrades."
          />
        </div>
      </article>

      {related.length > 0 ? (
        <section className="mx-auto max-w-3xl px-6 pb-10">
          <h2 className="font-serif text-2xl font-bold">Keep reading</h2>
          <ul className="mt-4 space-y-3">
            {related.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/journal/${entry.slug}`} className="font-medium text-sage hover:text-ink">
                  {entry.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <NewsletterForm source={`journal-${post.slug}`} />
      </section>

      <MarketingFooter />
    </main>
  );
}
