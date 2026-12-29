import Link from "next/link";
import { AFFILIATE_DISCLOSURE } from "@/lib/Affiliate-Engine";

const navLinks = [
  { href: "/mission", label: "Mission" },
  { href: "/blog", label: "Recipes" },
  { href: "/journal", label: "Journal" },
  { href: "/appeal", label: "Appeal a Denial" },
  { href: "/desk", label: "Desk" },
];

function Wordmark({ className = "text-2xl" }: { className?: string }) {
  return (
    <Link
      href="/welcome"
      className={`font-serif font-bold tracking-tight text-ink transition-opacity hover:opacity-80 ${className}`}
    >
      Almond<span className="text-primary italic">Mom</span>
    </Link>
  );
}

export function MarketingNav({
  ctaHref = "/desk#book",
  ctaLabel = "Book Desk",
}: {
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border/80 bg-card/75 py-2.5 pr-2.5 pl-6 shadow-[0_8px_30px_rgba(59,47,42,0.06)] backdrop-blur-xl">
        <Wordmark />
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink/65 transition-colors duration-300 hover:bg-muted hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={ctaHref}
            className="ml-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-strong hover:shadow-md active:translate-y-0"
          >
            {ctaLabel}
          </Link>
        </div>

        {/* Mobile menu: native <details>, so it works without JavaScript. */}
        <details className="group relative md:hidden">
          <summary
            aria-label="Open menu"
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full bg-muted text-ink transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className="absolute top-0 left-0 h-0.5 w-4 rounded bg-current transition-transform duration-300 group-open:translate-y-[5px] group-open:rotate-45" />
              <span className="absolute top-[5px] left-0 h-0.5 w-4 rounded bg-current transition-opacity duration-300 group-open:opacity-0" />
              <span className="absolute top-[10px] left-0 h-0.5 w-4 rounded bg-current transition-transform duration-300 group-open:-translate-y-[5px] group-open:-rotate-45" />
            </span>
          </summary>
          <div className="absolute top-14 right-0 w-64 rounded-3xl border border-border bg-card p-3 shadow-[0_20px_50px_rgba(59,47,42,0.12)]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-2xl px-4 py-3 text-sm font-medium text-ink/75 transition-colors hover:bg-muted hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={ctaHref}
              className="mt-2 block rounded-2xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              {ctaLabel}
            </Link>
          </div>
        </details>
      </nav>
    </header>
  );
}

const footerColumns = [
  {
    title: "Read",
    links: [
      { href: "/journal", label: "Journal" },
      { href: "/blog", label: "Recipes" },
      { href: "/ebook", label: "The Cozy Kitchen ebook" },
    ],
  },
  {
    title: "Get help",
    links: [
      { href: "/appeal", label: "Appeal a Denial" },
      { href: "/desk#book", label: "Desk by Seb" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/mission", label: "Mission" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="mt-12 border-t border-border bg-card/60 px-6 pt-16 pb-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Wordmark className="text-2xl" />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            A cozy kitchen journal for real families: simple recipes, honest
            swaps and a little help along the way.
          </p>
          <div className="flex gap-4 pt-1 text-sm font-medium">
            <a
              href="https://instagram.com/a_bagel_hater"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/60 transition-colors hover:text-primary"
            >
              Instagram
            </a>
            <a
              href="https://esteban.almondmom.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/60 transition-colors hover:text-primary"
            >
              Esteban
            </a>
          </div>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title}>
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {column.title}
            </p>
            <ul className="space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink/75 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <span>&copy; {new Date().getFullYear()} Almond Mom Kitchen</span>
        <span className="max-w-xl md:text-right">{AFFILIATE_DISCLOSURE}</span>
      </div>
    </footer>
  );
}
