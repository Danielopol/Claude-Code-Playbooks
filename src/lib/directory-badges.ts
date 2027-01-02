interface BaseBadge {
  /** Our listing on the directory, exactly as in the badge code it gives out. */
  href: string;
  /** Extra `rel` value, only where the directory's badge code asks for one. Never `nofollow`: it voids the listing. */
  rel?: string;
}

interface ImageBadge extends BaseBadge {
  /** Badge image, exactly as in the directory's badge code. */
  src: string;
  alt: string;
  /** Size from the badge code. Only the proportions matter: the band sets the height. */
  width: number;
  height: number;
}

interface HtmlBadge extends BaseBadge {
  /** Contents of the link, for a directory whose badge is HTML. Rendered as is. */
  html: string;
}

export type DirectoryBadge = ImageBadge | HtmlBadge;

/**
 * Badges in the footer band (`src/components/BadgeBand.tsx`), in display order.
 * To add one, add an entry here. Keep the link and image addresses unchanged:
 * many directories check the page for them before they list the site, and
 * recheck later. Removing a badge can drop the link or the whole listing.
 */
export const directoryBadges: DirectoryBadge[] = [
  {
    href: 'https://neeed.directory/products/claude-code-playbooks?utm_source=claude-code-playbooks',
    src: 'https://neeed.directory/badges/neeed-badge-light.svg',
    alt: 'Featured on neeed.directory',
    width: 139,
    height: 32,
  },
  {
    href: 'https://www.foundrlist.com/product/claudecodeplaybooks?utm_source=badge&utm_medium=embed',
    src: 'https://www.foundrlist.com/api/badge/claudecodeplaybooks',
    alt: 'Featured on FoundrList',
    width: 150,
    height: 48,
  },
  {
    href: 'https://www.claudeai.directory/launches/claude-code-playbooks',
    src: 'https://www.claudeai.directory/badge/claude-code-playbooks?theme=dark',
    alt: 'Claude Code Playbooks - Listed on Claude AI Directory',
    width: 220,
    height: 54,
  },
  {
    href: 'https://fazier.com/launches/www.claudecodehq.com',
    src: 'https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=dark',
    alt: 'Fazier badge',
    width: 250,
    height: 54,
  },
  {
    href: 'https://twelve.tools',
    src: 'https://twelve.tools/badge0-dark.svg',
    alt: 'Featured on Twelve Tools',
    width: 200,
    height: 54,
  },
  {
    href: 'https://startupfa.me/s/claude-code-playbooks?utm_source=www.claudecodehq.com',
    src: 'https://startupfa.me/badge?t=classic&theme=dark',
    alt: 'Claude Code Playbooks - Featured on Startup Fame',
    width: 171,
    height: 54,
  },
  {
    href: 'https://findly.tools/claude-code-playbooks?utm_source=claude-code-playbooks&utm_medium=badge',
    src: 'https://findly.tools/badges/findly-tools-badge-dark.svg',
    alt: 'Featured on Findly.tools',
    width: 175,
    height: 55,
  },
  {
    href: 'https://turbo0.com/item/claude-code-playbooks',
    src: 'https://img.turbo0.com/badge-listed-dark.svg',
    alt: 'Listed on Turbo0',
    width: 162,
    height: 54,
  },
  {
    href: 'https://tinylaunch.com',
    src: 'https://tinylaunch.com/tinylaunch_badge_launching_soon.svg',
    alt: 'TinyLaunch Badge',
    width: 178,
    height: 54,
  },
  {
    href: 'https://www.codehype.ai/product/claude-code-playbooks?utm_source=codehype_badge',
    src: 'https://www.codehype.ai/badges/claude-code-playbooks.svg?variant=find-us&v=20',
    alt: 'Featured on CodeHype',
    width: 205,
    height: 54,
  },
  {
    href: 'https://newtool.site/item/claude-code-playbooks?utm_source=claudecodehq.com',
    src: 'https://newtool.site/badges/newtool-dark.svg',
    alt: 'Featured on NewTool.site',
    width: 210,
    height: 54,
  },
  {
    href: 'https://dailypings.com/p/claude-code-playbooks',
    src: 'https://dailypings.com/badge.svg',
    alt: 'Featured on DailyPings',
    width: 179,
    height: 32,
  },
  {
    href: 'https://tooldirs.com/',
    src: 'https://tooldirs.com/badge/badge_dark.svg',
    alt: 'Featured on ToolDirs',
    width: 200,
    height: 54,
  },
  {
    href: 'https://firstlook.tools/',
    src: 'https://firstlook.tools/badge/badge_dark.svg',
    alt: 'Featured on First Look',
    width: 200,
    height: 54,
  },
  {
    href: 'https://www.showmysites.com',
    src: 'https://www.showmysites.com/static/backlink/gray_border.webp',
    alt: 'ShowMySites Badge',
    width: 200,
    height: 60,
  },
  {
    href: 'https://saascubes.com/',
    src: 'https://saascubes.com/images/badges/badge-dark.png',
    alt: 'Listed on SaaS Cubes',
    width: 175,
    height: 54,
  },
  {
    // This directory gives out HTML instead of an image.
    href: 'https://launched.tools/tools/claude-code-playbooks',
    html: `<span style="display:inline-flex;align-items:center;gap:8px;height:40px;background:#15170F;border:1px solid #D4D7C9;border-radius:10px;padding:0 12px;white-space:nowrap;font-family:sans-serif">
  <span style="width:22px;height:22px;border-radius:6px;background:#C6F94E;display:inline-flex;align-items:center;justify-content:center">
    <svg width="13" height="13" viewBox="128 120 264 264" aria-hidden="true"><path d="M214 120 L392 120 L392 298 Z" fill="#15170F"></path><path d="M156 356 L322 190" stroke="#15170F" stroke-width="78" fill="none"></path></svg>
  </span>
  <span style="display:flex;flex-direction:column;line-height:1.2">
    <span style="font-weight:700;font-size:12px;color:#F5F6F0">Featured on launched.tools</span>
    <span style="font-size:10px;color:#878C79">REVIEWED ✓</span>
  </span>
</span>`,
  },
];
