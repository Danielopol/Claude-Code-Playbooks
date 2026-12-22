/**
 * Mirrors src/lib/categories.ts. Kept as a plain .mjs copy because the
 * pipeline scripts run under plain Node (no TS transpile step) and this list
 * changes rarely — if categories.ts gains/renames a category, update here too.
 */
export const CATEGORIES = [
  { id: 'file-organization', name: 'File Organization', description: 'Auto-rename, sort, deduplicate, and organize files' },
  { id: 'note-management', name: 'Note Management', description: 'Obsidian, Logseq, and note-taking workflows' },
  { id: 'task-management', name: 'Task Management', description: 'Todo lists, project tracking, and productivity' },
  { id: 'productivity', name: 'Productivity', description: 'Dashboards, automation, and workflow optimization' },
  { id: 'knowledge-management', name: 'Knowledge Management', description: 'Second brain, research synthesis, and information organization' },
  { id: 'career-development', name: 'Career Development', description: 'Resume, interviews, job search, and career growth' },
  { id: 'personal-development', name: 'Personal Development', description: 'Habits, journaling, and self-improvement' },
  { id: 'education', name: 'Education', description: 'Study guides, learning, and skill development' },
  { id: 'research-writing', name: 'Research & Writing', description: 'PDF analysis, academic research, and content creation' },
  { id: 'market-research', name: 'Market Research', description: 'Competitor analysis, market sizing, and business planning' },
  { id: 'finance-accounting', name: 'Finance & Accounting', description: 'Expense tracking, invoicing, and financial analysis' },
  { id: 'finance', name: 'Finance', description: 'Budgets, expenses, and personal finance' },
  { id: 'marketing-content', name: 'Marketing & Content', description: 'Ad copy, SEO, social media, and content marketing' },
  { id: 'legal-compliance', name: 'Legal & Compliance', description: 'Contract review, legal research, and compliance' },
  { id: 'hr-recruiting', name: 'HR & Recruiting', description: 'Resume screening, job descriptions, and HR workflows' },
  { id: 'creative-design', name: 'Creative & Design', description: 'Worldbuilding, creative writing, and game design' },
  { id: 'creative-writing', name: 'Creative Writing', description: 'Fiction, worldbuilding, and storytelling assistance' },
  { id: 'developer-tools', name: 'Developer Tools', description: 'Changelogs, documentation, and development workflows — CODING/SOFTWARE DEVELOPMENT' },
  { id: 'academic-research', name: 'Academic Research', description: 'Research workflows, literature review, manuscript review, and academic writing' },
  { id: 'executive-strategy', name: 'Executive Strategy', description: 'CEO advisory, competitive intelligence, startup analysis, and strategic foresight' },
  { id: 'sales-revenue', name: 'Sales & Revenue', description: 'Pipeline management, customer success, revenue operations, and sales automation' },
  { id: 'project-management', name: 'Project Management', description: 'Agile workflows, sprint planning, scrum ceremonies, and team coordination' },
  { id: 'media-production', name: 'Media Production', description: 'Podcast workflows, video clip creation, content repurposing, and production management' },
  { id: 'communications', name: 'Communications', description: 'Proposals, press releases, newsletters, speeches, and professional communication' },
  { id: 'operations-compliance', name: 'Operations & Compliance', description: 'SOPs, policy documentation, vendor evaluation, audits, and change management' },
  { id: 'data-reporting', name: 'Data & Reporting', description: 'Dashboard narratives, KPI analysis, survey reports, and data quality assessment' },
  { id: 'customer-support', name: 'Customer Support', description: 'Ticket triage, escalation, KB articles, and response drafting' },
  { id: 'bio-research', name: 'Bio Research', description: 'Bioinformatics, lab data processing, and scientific workflows' },
  { id: 'product-management', name: 'Product Management', description: 'Feature specs, metrics review, roadmaps, and product strategy' },
  { id: 'equity-research', name: 'Equity Research', description: 'Earnings analysis, sector overviews, coverage initiation, and investment thesis tracking' },
  { id: 'investment-banking', name: 'Investment Banking', description: 'Deal execution, pitch decks, CIMs, merger models, and buyer lists' },
  { id: 'private-equity', name: 'Private Equity', description: 'Deal sourcing, due diligence, IC memos, portfolio monitoring, and value creation' },
  { id: 'wealth-management', name: 'Wealth Management', description: 'Client reports, financial planning, portfolio rebalancing, and tax optimization' },
  { id: 'trading-markets', name: 'Trading & Markets', description: 'Fixed income, FX, options, macro analysis, and quantitative trading strategies' },
];

export const CODING_CATEGORY = 'developer-tools';

export const NON_CODING_CATEGORY_IDS = new Set(
  CATEGORIES.filter((c) => c.id !== CODING_CATEGORY).map((c) => c.id)
);
