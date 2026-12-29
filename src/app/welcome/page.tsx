import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Refrigerator, ShoppingBag, Check } from "lucide-react";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { DeskLeadCta } from "@/components/marketing/desk-lead";
import { MarketingFooter, MarketingNav } from "@/components/marketing/site-chrome";

const features = [
  {
    icon: Refrigerator,
    title: "Fridge Rescue",
    desc: "Tell us what's in your fridge and get a simple, real-food recipe that uses it up before it goes to waste.",
    href: "/login",
    tint: "bg-sage-light text-primary",
  },
  {
    icon: ShoppingBag,
    title: "Grocery swaps",
    desc: "Paste your shopping list and see gentle, whole-food swaps for the items you buy every week.",
    href: "/login",
    tint: "bg-blush text-coral-strong",
  },
  {
    icon: BookOpen,
    title: "The Journal",
    desc: "Cozy guides on pantry basics, label reading and weeknight cooking, written in plain words.",
    href: "/journal",
    tint: "bg-secondary text-ink",
  },
];

const promises = [
  "Real food, not rules",
  "Simple recipes for busy weeknights",
  "Plain-language guides",
  "Free to start",
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <MarketingNav ctaHref="/login" ctaLabel="Start cooking" />

      {/* Hero */}
      <section className="almond-wash relative px-6 pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="rise-in inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> A cozy kitchen companion
            </span>
            <h1 className="rise-in rise-in-1 mt-6 font-serif text-5xl leading-[1.05] font-bold text-ink md:text-7xl">
              Good food, <span className="text-primary italic">made simple.</span>
            </h1>
            <p className="rise-in rise-in-2 mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              Almond Mom helps you cook with what you have, shop a little smarter
              and feel calm in your kitchen. Recipes, swaps and guides for real
              families, without the guilt.
            </p>
            <div className="rise-in rise-in-3 mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-[0_12px_30px_rgba(95,115,84,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-strong"
              >
                Start cooking
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/journal"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card/80 px-8 py-4 text-base font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-card hover:shadow-md"
              >
                Read the Journal
              </Link>
            </div>
            <ul className="rise-in rise-in-3 mt-10 grid max-w-md grid-cols-2 gap-3 text-sm text-ink/70">
              {promises.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise-in rise-in-2 relative">
            <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-blush/60 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-card shadow-[0_30px_60px_rgba(59,47,42,0.15)]">
              <Image
                src="/images/hero.png"
                alt="A sunny kitchen counter with greens, almonds, avocados and olive oil"
                fill
                priority
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="animate-float absolute -bottom-6 -left-6 hidden rounded-3xl border border-border bg-card/90 px-5 py-4 shadow-lg backdrop-blur md:block">
              <p className="font-hand text-2xl text-ink">Sunday letter</p>
              <p className="text-xs text-muted-foreground">One cozy email a week</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="solutions" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mb-14 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">What&apos;s inside</p>
            <h2 className="mt-3 font-serif text-4xl font-bold text-ink md:text-5xl">
              Your kitchen, a little calmer.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="reveal group rounded-[2rem] border border-border bg-card p-8 transition-all duration-500 ease-[var(--ease-emphasis)] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(59,47,42,0.10)]"
              >
                <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl ${feature.tint}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-ink">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">{feature.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Try it
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-6 py-12">
        <div className="reveal mx-auto grid max-w-6xl items-center gap-12 overflow-hidden rounded-[2.5rem] bg-sage-light p-10 md:grid-cols-2 md:p-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Our mission</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-bold text-ink md:text-5xl">
              Knowing what&apos;s inside, <span className="text-primary italic">without the stress.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/70">
              We believe a home kitchen should feel like a safe, happy place.
              Almond Mom keeps things simple: cook with what you have, read labels
              with confidence and enjoy the food you make.
            </p>
            <Link
              href="/mission"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-coral-strong"
            >
              Read the full mission <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]">
            <Image
              src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800"
              alt="A bowl of colorful vegetable soup"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover transition-transform duration-[1.5s] ease-[var(--ease-standard)] hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Sign up */}
      <section className="mx-auto max-w-3xl space-y-10 px-6 py-24 text-left">
        <div className="reveal">
          <NewsletterForm source="welcome" />
        </div>
        <div className="reveal">
          <DeskLeadCta source="welcome" />
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
