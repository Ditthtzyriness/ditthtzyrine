'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

const primaryNav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/stack', label: 'Stack' },
  { href: '/projects', label: 'Projects' },
  { href: '/journey', label: 'Journey' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' }
];

const secondaryNav = [
  { href: '/process', label: 'Process' },
  { href: '/faq', label: 'FAQ' },
  { href: '/privacy', label: 'Privacy Policy' }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'border-b bg-obsidian/85 backdrop-blur-md' : 'border-b border-transparent'
      )}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label="DITTH — home">
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center rounded-sm border border-strong transition-colors duration-300 group-hover:border-olive"
          >
            <span className="font-serif text-sm italic leading-none text-olive">D</span>
          </span>
          <span className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-ivory">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'font-display text-[13px] font-medium tracking-wide transition-colors duration-300',
                isActive(item.href) ? 'text-olive' : 'text-beige/70 hover:text-ivory'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full border px-4 py-1.5 font-display text-[13px] font-medium text-ivory transition-colors duration-300 hover:border-olive hover:text-olive md:inline-flex"
          >
            Let&apos;s Connect
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="rounded-sm p-2 text-ivory transition-colors hover:text-olive lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col bg-obsidian lg:hidden"
          >
            <div className="container-page flex h-16 items-center justify-between">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-ivory">
                {site.name}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="rounded-sm p-2 text-ivory transition-colors hover:text-olive"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav
              aria-label="Mobile"
              className="container-page mt-6 flex flex-1 flex-col overflow-y-auto pb-10"
            >
              {primaryNav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={reduce ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: reduce ? 0 : 0.05 * i,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'block border-b py-4 font-display text-2xl font-semibold tracking-tight transition-colors duration-300',
                      isActive(item.href) ? 'text-olive' : 'text-ivory hover:text-olive'
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {secondaryNav.map((item) => (
                  <Link key={item.href} href={item.href} className="label-muted">
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
