import { SITE } from "@/lib/site";
import {
  Instagram,
  LogoMark,
  TikTok,
  XMark,
  Youtube,
} from "@/components/ui/Icons";

const FOOTER_LINKS = {
  Shop: [
    { label: "Drop 04", href: "#drop" },
    { label: "Core Tee", href: "#drop" },
    { label: "Oversized Tee", href: "#drop" },
    { label: "Heavy Crew", href: "#drop" },
    { label: "The Starter Stack", href: "#drop" },
  ],
  Help: [
    { label: "Size guide", href: "#fit" },
    { label: "Shipping & returns", href: "#order" },
    { label: "Wash-50 guarantee", href: "#method" },
    { label: "Track an order", href: "#order" },
    { label: "Contact", href: `mailto:${SITE.email}` },
  ],
  Company: [
    { label: "The method", href: "#method" },
    { label: "Our story", href: "#fit" },
    { label: "Reviews", href: "#reviews" },
    { label: "Journal", href: "#fit" },
    { label: "Careers", href: "#order" },
  ],
} as const;

const SOCIALS = [
  { label: "Instagram", href: SITE.social.instagram, Icon: Instagram },
  { label: "TikTok", href: SITE.social.tiktok, Icon: TikTok },
  { label: "YouTube", href: SITE.social.youtube, Icon: Youtube },
  { label: "X (Twitter)", href: SITE.social.x, Icon: XMark },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-20 sm:px-8 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-paper"
            >
              <LogoMark className="h-6 w-6" />
              {SITE.name}
              <span className="sr-only">— back to top</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              {SITE.description}
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-block text-sm font-semibold text-paper underline-offset-4 hover:underline"
            >
              {SITE.email}
            </a>
            <ul className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark text-paper/70 transition-colors hover:border-paper/50 hover:text-paper"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <nav
              key={group}
              aria-label={group}
              className="lg:col-span-2"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/40">
                {group}
              </h3>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-paper/75 transition-colors hover:text-paper"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark pt-8 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <li key={item}>
                <a
                  href="#top"
                  className="transition-colors hover:text-paper"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}