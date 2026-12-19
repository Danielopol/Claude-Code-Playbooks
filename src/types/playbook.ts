export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type Category =
  | 'file-organization'
  | 'note-management'
  | 'task-management'
  | 'productivity'
  | 'knowledge-management'
  | 'career-development'
  | 'personal-development'
  | 'education'
  | 'research-writing'
  | 'market-research'
  | 'finance-accounting'
  | 'finance'
  | 'marketing-content'
  | 'legal-compliance'
  | 'hr-recruiting'
  | 'creative-design'
  | 'creative-writing'
  | 'developer-tools'
  | 'academic-research'
  | 'executive-strategy'
  | 'sales-revenue'
  | 'project-management'
  | 'media-production'
  | 'communications'
  | 'operations-compliance'
  | 'data-reporting'
  | 'customer-support'
  | 'bio-research'
  | 'product-management'
  | 'equity-research'
  | 'investment-banking'
  | 'private-equity'
  | 'wealth-management'
  | 'trading-markets';

export interface Playbook {
  slug: string;
  title: string;
  description: string;
  seoHook?: string;
  targetAudience?: string;
  exampleUseCase?: string;
  category: Category;
  difficulty: Difficulty;
  timeToSetup: string;
  author: string;
  sourceUrl?: string;
  sourceNofollow?: boolean;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
  noindex?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  content: string;
  claudeMdTemplate?: string;
}

export interface PlaybookFrontmatter {
  title: string;
  description: string;
  seoHook?: string;
  targetAudience?: string;
  exampleUseCase?: string;
  category: Category;
  difficulty: Difficulty;
  timeToSetup: string;
  author: string;
  sourceUrl?: string;
  /**
   * Add rel="nofollow" to the Source link. Set it when a vendor submitted the
   * playbook and sourceUrl points to their own product page.
   */
  sourceNofollow?: boolean;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
  /**
   * Keep the page live for visitors but out of Google's index and the sitemap.
   * Used for playbooks Google has already declined to index ("crawled -
   * currently not indexed") whose main content is republished from elsewhere.
   */
  noindex?: boolean;
  /**
   * The site owner wrote this playbook, so the ChatGPT plugin may serve it under
   * the site's own terms. Only `npm run license:audit` reads it, and it ignores
   * the marker when the playbook has a sourceUrl or an author other than
   * "Claude Code Playbooks".
   */
  ownWork?: boolean;
  /**
   * Search-result overrides. When set, they replace title/description in the
   * <title>, meta description and social tags only; the page H1, cards and
   * plugin catalog keep using title/description. Keep seoTitle <= ~45 chars
   * (the " | Claude Code Playbooks" suffix is added) and seoDescription <= ~155.
   */
  seoTitle?: string;
  seoDescription?: string;
}
