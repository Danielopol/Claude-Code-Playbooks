export interface DirectoryBadge {
  /** Our listing on the directory, exactly as in the badge code it gives out. */
  href: string;
  /** Badge image, exactly as in the directory's badge code. */
  src: string;
  alt: string;
  /** Size from the badge code. Only the proportions matter: the band sets the height. */
  width: number;
  height: number;
}

/**
 * Badges in the footer band (`src/components/BadgeBand.tsx`), in display order.
 * To add one, add an entry here. Keep the link and image addresses unchanged:
 * many directories check the page for them before they list the site.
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
];
