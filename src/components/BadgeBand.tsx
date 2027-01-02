'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import { directoryBadges } from '@/lib/directory-badges';

const SECONDS_PER_BADGE = 5;
/** Keeps a short list from racing across a full-width band. */
const MIN_SECONDS = 30;

/**
 * Footer band of directory badges that scrolls sideways in a loop. The motion
 * is CSS (`.badge-band` in globals.css), and the links are in the static HTML,
 * where directories look for them. The list is rendered twice to make the loop
 * seamless; the copy is hidden from screen readers and the tab order.
 */
export function BadgeBand() {
  const bandRef = useRef<HTMLElement>(null);

  // Lazy images only start loading once they slide into the band, so they would
  // show up blank. Load them all when the footer gets close, and not before.
  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        band.querySelectorAll('img').forEach((img) => {
          img.loading = 'eager';
        });
        observer.disconnect();
      },
      { rootMargin: '600px' },
    );
    observer.observe(band);
    return () => observer.disconnect();
  }, []);

  if (directoryBadges.length === 0) return null;

  const seconds = Math.max(MIN_SECONDS, directoryBadges.length * SECONDS_PER_BADGE);

  return (
    <section
      ref={bandRef}
      aria-label="Directories that list this site"
      className="badge-band"
      style={{ '--badge-band-duration': `${seconds}s` } as CSSProperties}
    >
      <div className="badge-band-track">
        {[false, true].map((isCopy) => (
          <ul key={String(isCopy)} className="badge-band-list" aria-hidden={isCopy || undefined}>
            {directoryBadges.map((badge) => (
              <li key={badge.href} className="shrink-0">
                <a
                  href={badge.href}
                  target="_blank"
                  rel={badge.rel ? `noopener ${badge.rel}` : 'noopener'}
                  tabIndex={isCopy ? -1 : undefined}
                  className="block"
                >
                  {'html' in badge ? (
                    <span className="block h-10" dangerouslySetInnerHTML={{ __html: badge.html }} />
                  ) : (
                    <Image
                      src={badge.src}
                      alt={badge.alt}
                      width={badge.width}
                      height={badge.height}
                      className="h-10 w-auto max-w-none"
                      unoptimized
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
