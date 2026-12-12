import Link from 'next/link';
import { site, getSocialLinks } from '@/data/site';

const exploreNav = [
  { href: '/about', label: 'About' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/stack', label: 'Stack' },
  { href: '/projects', label: 'Projects' }
];

const moreNav = [
  { href: '/journey', label: 'Journey' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/faq', label: 'FAQ' }
];

const linkClass =
  'text-sm text-beige/70 transition-colors duration-300 hover:text-olive';

export function SiteFooter() {
  const socials = getSocialLinks();

  return (
    <footer className="border-t">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-ivory">
            {site.name}
          </p>
          <p className="body mt-4 max-w-sm">
            Independent software developer — building thoughtful digital products, scalable
            applications, and meaningful software experiences.
          </p>
          <p className="mt-6 font-serif text-sm italic text-muted">
            Engineering digital experiences with purpose.
          </p>
        </div>

        <nav aria-label="Explore" className="md:col-span-2">
          <p className="label-muted">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {exploreNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="More" className="md:col-span-2">
          <p className="label-muted">More</p>
          <ul className="mt-4 space-y-2.5">
            {moreNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label-muted">Connect</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 block break-all text-sm text-beige/70 transition-colors duration-300 hover:text-olive"
          >
            {site.email}
          </a>
          {socials.length > 0 && (
            <ul className="mt-4 space-y-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Link href="/privacy" className="mt-5 inline-block text-sm text-muted transition-colors duration-300 hover:text-olive">
            Privacy Policy
          </Link>
        </div>
      </div>

      <div className="border-t">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-5 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted">{site.url.replace('https://', '')}</p>
        </div>
      </div>
    </footer>
  );
}
