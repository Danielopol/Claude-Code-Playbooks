export interface DirectoryBadge {
  /** Our listing on the directory, exactly as in the badge code it gives out. */
  href: string;
  /** Badge image, exactly as in the directory's badge code. */
  src: string;
  alt: string;
  /** Size from the badge code. Only the proportions matter: the band sets the height. */
  width: number;
  height: number;
  /** Extra `rel` value, only where the directory's badge code asks for one. Never `nofollow`: it voids the listing. */
  rel?: string;
}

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
    href: 'https://twelve.tools',
    src: 'https://twelve.tools/badge0-dark.svg',
    alt: 'Featured on Twelve Tools',
    width: 200,
    height: 54,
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
    href: 'https://tinylaunch.com',
    src: 'https://tinylaunch.com/tinylaunch_badge_launching_soon.svg',
    alt: 'TinyLaunch Badge',
    width: 178,
    height: 54,
  },
];
