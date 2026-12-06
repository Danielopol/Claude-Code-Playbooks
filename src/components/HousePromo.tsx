'use client';

import { track } from '@vercel/analytics';
import { ArrowRight } from 'lucide-react';
import { housePromoHref, type PromoCopy } from '@/lib/house-promo';
import { cn } from '@/lib/utils';

interface HousePromoProps extends PromoCopy {
  /** Where the card sits, e.g. "blog:claude-skills-hr". Sent as utm_content. */
  placement: string;
  className?: string;
}

/**
 * Card promoting ilooveai, our own product. Labeled as ours rather than
 * Sponsored, and logged under its own event so it never mixes with the
 * sponsor click report.
 */
export function HousePromo({ heading, body, placement, className }: HousePromoProps) {
  return (
    <aside
      className={cn(
        'not-prose rounded-lg border border-[#a855f7]/40 bg-gradient-to-br from-[#a855f7]/10 to-[#22d3ee]/5 p-5 md:p-6',
        className
      )}
    >
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground/80 mb-2">
        From the team behind Claude Code Playbooks
      </p>
      <p className="text-lg font-semibold text-foreground mb-2">{heading}</p>
      <p className="text-sm text-muted-foreground mb-4">{body}</p>
      <a
        href={housePromoHref(placement)}
        target="_blank"
        rel="noopener"
        onClick={() => track('House Promo Click', { product: 'ilooveai', placement })}
        className="inline-flex items-center gap-2 rounded-full bg-[#a855f7] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9333ea] transition-colors"
      >
        Join the ilooveai waitlist
        <ArrowRight className="h-4 w-4" />
      </a>
    </aside>
  );
}
