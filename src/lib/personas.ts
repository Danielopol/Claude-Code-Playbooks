import { Category } from '@/types/playbook';

export interface PersonaInfo {
  id: string;
  name: string;
  title: string;
  description: string;
  seoDescription: string;
  icon: string;
  categories: Category[];
}

// Personas derived from targetAudience analysis across 742 playbooks.
// Categories are ordered by actual playbook-to-persona match count (highest first).
export const personas: PersonaInfo[] = [
  // 248 playbook matches
  {
    id: 'researchers',
    name: 'Researchers & Scientists',
    title: 'AI Tools for Researchers & Scientists',
    description: 'Accelerate literature review, data analysis, manuscript writing, and lab workflows.',
    seoDescription: 'Claude Code playbooks for researchers and scientists — automate literature review, data analysis, lab workflows, manuscript writing, and research synthesis with AI.',
    icon: 'Microscope',
    categories: ['academic-research', 'data-reporting', 'research-writing', 'bio-research', 'knowledge-management'],
  },
  // 219 playbook matches
  {
    id: 'developers',
    name: 'Engineers & Developers',
    title: 'AI Tools for Engineers & Developers',
    description: 'Automate changelogs, documentation, code review, CI/CD, and development workflows.',
    seoDescription: 'Claude Code playbooks for engineers and developers — automate documentation, code review, DevOps, project scaffolding, and development workflows with AI.',
    icon: 'Code',
    categories: ['developer-tools', 'project-management', 'productivity', 'data-reporting'],
  },
  // 156 playbook matches
  {
    id: 'executives',
    name: 'Executives & Directors',
    title: 'Claude for Executives & Directors',
    description: 'Strategic analysis, competitive intelligence, board presentations, and decision support.',
    seoDescription: 'How to use Claude as an executive — Claude Code playbooks for executives and directors: an AI chief of staff, competitive intelligence, strategic foresight, communications, and decision support.',
    icon: 'Target',
    categories: ['executive-strategy', 'sales-revenue', 'marketing-content', 'productivity', 'communications', 'operations-compliance'],
  },
  // 150 playbook matches
  {
    id: 'startup-founders',
    name: 'Startup Founders',
    title: 'AI Tools for Startup Founders',
    description: 'Launch faster with marketing, market research, legal, hiring, and sales playbooks.',
    seoDescription: 'Claude Code playbooks for startup founders — marketing, market research, legal compliance, hiring, sales automation, and go-to-market strategy with AI.',
    icon: 'Rocket',
    categories: ['marketing-content', 'market-research', 'legal-compliance', 'hr-recruiting', 'sales-revenue', 'executive-strategy'],
  },
  // 140 playbook matches
  {
    id: 'students',
    name: 'Students & Educators',
    title: 'Claude for Teachers, Students & Educators',
    description: 'Study smarter with research assistance, note organization, and learning workflows.',
    seoDescription: 'How to use Claude for teaching and studying — Claude Code playbooks for teachers, students, and educators: lesson plans, courses and quizzes, study guides, research assistance, and note organization.',
    icon: 'GraduationCap',
    categories: ['academic-research', 'research-writing', 'education', 'knowledge-management', 'creative-design'],
  },
  // 134 playbook matches
  {
    id: 'operations-managers',
    name: 'Operations Managers',
    title: 'AI Tools for Operations Managers',
    description: 'Streamline SOPs, compliance audits, vendor evaluation, and process documentation.',
    seoDescription: 'Claude Code playbooks for operations managers — automate SOPs, compliance audits, vendor evaluation, policy documentation, and change management with AI.',
    icon: 'ClipboardCheck',
    categories: ['operations-compliance', 'data-reporting', 'legal-compliance', 'productivity', 'project-management', 'sales-revenue'],
  },
  // 128 playbook matches
  {
    id: 'marketers',
    name: 'Marketers',
    title: 'AI Tools for Marketers',
    description: 'Generate ad copy, manage campaigns, analyze competitors, and scale content production.',
    seoDescription: 'Claude Code playbooks for marketers — generate ad copy, SEO content, social media posts, competitor analysis, and campaign automation with AI.',
    icon: 'Megaphone',
    categories: ['marketing-content', 'creative-design', 'market-research', 'data-reporting', 'sales-revenue', 'media-production'],
  },
  // 102 playbook matches
  {
    id: 'hr-managers',
    name: 'HR & People Ops',
    title: 'Claude for HR & People Ops',
    description: 'Streamline recruiting, onboarding, policy documentation, and internal communications.',
    seoDescription: 'How to use Claude for HR — Claude Code playbooks for HR professionals and people ops: resume screening, job descriptions, onboarding, policy docs, and team communications.',
    icon: 'Users',
    categories: ['hr-recruiting', 'communications', 'legal-compliance', 'operations-compliance', 'productivity'],
  },
  // 92 playbook matches
  {
    id: 'writers',
    name: 'Writers & Editors',
    title: 'AI Tools for Writers & Editors',
    description: 'Draft articles, manage editorial workflows, and repurpose content across formats.',
    seoDescription: 'Claude Code playbooks for writers and editors — creative writing, content editing, editorial workflows, knowledge management, and publishing with AI.',
    icon: 'Feather',
    categories: ['marketing-content', 'research-writing', 'creative-writing', 'knowledge-management', 'creative-design'],
  },
  // 86 playbook matches
  {
    id: 'freelancers',
    name: 'Freelancers & Small Business',
    title: 'AI Tools for Freelancers & Small Business',
    description: 'Handle marketing, invoicing, productivity, and client work without a full team.',
    seoDescription: 'Claude Code playbooks for freelancers and small business owners — marketing, invoicing, client management, productivity, and financial tracking with AI.',
    icon: 'Briefcase',
    categories: ['marketing-content', 'finance-accounting', 'productivity', 'finance', 'market-research'],
  },
  // 82 playbook matches
  {
    id: 'consultants',
    name: 'Consultants & Coaches',
    title: 'Claude for Consultants & Coaches',
    description: 'Deliver strategic insights, manage engagements, and create client deliverables faster.',
    seoDescription: 'How to use Claude for consulting — Claude Code playbooks for consultants and coaches: strategic analysis, market research, client deliverables, frameworks, and proposal writing.',
    icon: 'Lightbulb',
    categories: ['executive-strategy', 'market-research', 'research-writing', 'project-management', 'data-reporting'],
  },
  // 79 playbook matches
  {
    id: 'finance-professionals',
    name: 'Finance & Accounting',
    title: 'Claude for Finance & Accounting',
    description: 'Automate bookkeeping, financial reporting, reconciliation, and compliance workflows.',
    seoDescription: 'How to use Claude for accounting and finance — Claude Code playbooks for accountants and finance teams: expense tracking, invoicing, reconciliation, financial analysis, reporting, and compliance.',
    icon: 'DollarSign',
    categories: ['finance', 'finance-accounting', 'data-reporting', 'legal-compliance'],
  },
  // 69 playbook matches
  {
    id: 'sales-professionals',
    name: 'Sales Professionals',
    title: 'AI Tools for Sales Professionals',
    description: 'Manage pipelines, draft proposals, research prospects, and automate outreach.',
    seoDescription: 'Claude Code playbooks for sales professionals — pipeline management, proposal writing, prospect research, and revenue operations with AI.',
    icon: 'TrendingUp',
    categories: ['sales-revenue', 'market-research', 'marketing-content', 'communications'],
  },
  // 59 playbook matches
  {
    id: 'data-analysts',
    name: 'Data Analysts',
    title: 'AI Tools for Data Analysts',
    description: 'Build dashboards, automate KPI analysis, generate reports, and assess data quality.',
    seoDescription: 'Claude Code playbooks for data analysts — dashboard narratives, KPI analysis, survey reports, data quality assessment, and automated reporting with AI.',
    icon: 'BarChart3',
    categories: ['data-reporting', 'academic-research', 'developer-tools'],
  },
  // 49 playbook matches
  {
    id: 'product-managers',
    name: 'Product Managers',
    title: 'AI Tools for Product Managers',
    description: 'Write feature specs, analyze metrics, build roadmaps, and synthesize user feedback.',
    seoDescription: 'Claude Code playbooks for product managers — feature specs, metrics analysis, roadmap planning, user feedback synthesis, and market research with AI.',
    icon: 'Package',
    categories: ['product-management', 'market-research', 'project-management', 'data-reporting'],
  },
  // 46 playbook matches
  {
    id: 'content-creators',
    name: 'Media & Content Creators',
    title: 'AI Tools for Media & Content Creators',
    description: 'Produce podcasts, repurpose video content, and manage multi-platform distribution.',
    seoDescription: 'Claude Code playbooks for content creators — podcast workflows, video clip creation, content repurposing, social media, and production management with AI.',
    icon: 'Mic',
    categories: ['media-production', 'marketing-content', 'creative-design'],
  },
  // 42 playbook matches
  {
    id: 'executive-assistants',
    name: 'Admin & Executive Assistants',
    title: 'AI Tools for Admin & Executive Assistants',
    description: 'Organize files, draft communications, manage schedules, and streamline office workflows.',
    seoDescription: 'Claude Code playbooks for administrative and executive assistants — file organization, communications, scheduling, HR support, and office automation with AI.',
    icon: 'CalendarCheck',
    categories: ['productivity', 'file-organization', 'communications', 'hr-recruiting'],
  },
  // 39 playbook matches
  {
    id: 'legal-professionals',
    name: 'Legal Professionals',
    title: 'AI Tools for Legal Professionals',
    description: 'Review contracts, research case law, draft compliance docs, and manage legal workflows.',
    seoDescription: 'Claude Code playbooks for legal professionals — contract review, legal research, compliance documentation, and policy management with AI.',
    icon: 'Scale',
    categories: ['legal-compliance', 'file-organization', 'operations-compliance'],
  },
  // 38 playbook matches
  {
    id: 'project-managers',
    name: 'Project Managers',
    title: 'Claude for Project Managers',
    description: 'Plan sprints, track progress, coordinate teams, and generate status reports.',
    seoDescription: 'How to use Claude for project management — Claude Code playbooks for project managers: sprint planning, status reports, team coordination, agile workflows, and task management.',
    icon: 'LayoutGrid',
    categories: ['project-management', 'productivity', 'operations-compliance', 'data-reporting', 'task-management'],
  },
  // 35 playbook matches
  {
    id: 'designers',
    name: 'Designers',
    title: 'AI Tools for Designers',
    description: 'Audit accessibility, generate design assets, and manage creative workflows.',
    seoDescription: 'Claude Code playbooks for UX/UI and graphic designers — accessibility audits, design asset management, creative workflows, and marketing materials with AI.',
    icon: 'Palette',
    categories: ['creative-design', 'marketing-content', 'file-organization'],
  },
  // 22 playbook matches
  {
    id: 'healthcare-professionals',
    name: 'Healthcare Professionals',
    title: 'AI Tools for Healthcare Professionals',
    description: 'Analyze research, process clinical data, and manage medical documentation.',
    seoDescription: 'Claude Code playbooks for healthcare professionals — medical research, clinical data processing, patient documentation, and scientific workflows with AI.',
    icon: 'Heart',
    categories: ['academic-research', 'data-reporting', 'personal-development'],
  },
  // 20 playbook matches (career-development category)
  {
    id: 'job-seekers',
    name: 'Job Seekers & Career Changers',
    title: 'Claude for Job Seekers: Resumes, Applications & Career Moves',
    description: 'Tailor resumes to each job, pass ATS screening, write stronger bullets, and keep your career record in one place.',
    seoDescription: 'How to use Claude for your job search — Claude Code playbooks for job seekers and career changers: resume tailoring, ATS checks, resume bullets, resume builders and PDF export, career records, and Chinese or role-specific resumes.',
    icon: 'Briefcase',
    categories: ['career-development', 'personal-development'],
  },
  // 20 playbook matches
  {
    id: 'ecommerce',
    name: 'E-Commerce Operators',
    title: 'AI Tools for E-Commerce Operators',
    description: 'Optimize product listings, manage inventory copy, and scale marketing campaigns.',
    seoDescription: 'Claude Code playbooks for e-commerce operators — product listings, marketing campaigns, sales automation, and competitive analysis with AI.',
    icon: 'ShoppingCart',
    categories: ['marketing-content', 'sales-revenue', 'market-research'],
  },
  // Customer support — important distinct role
  {
    id: 'customer-support',
    name: 'Customer Support Teams',
    title: 'AI Tools for Customer Support Teams',
    description: 'Triage tickets, draft responses, build knowledge bases, and manage escalations.',
    seoDescription: 'Claude Code playbooks for customer support teams — ticket triage, response drafting, knowledge base creation, and escalation management with AI.',
    icon: 'Headphones',
    categories: ['customer-support', 'communications', 'knowledge-management'],
  },
  // Financial Services personas — 55 playbooks across 5 categories
  // 19 playbook matches (equity-research + finance-accounting)
  {
    id: 'equity-research-analysts',
    name: 'Equity Research Analysts',
    title: 'Claude for Equity Research',
    description: 'Draft morning notes, build earnings models, initiate coverage, and track investment theses.',
    seoDescription: 'How to use Claude for equity research — Claude Code playbooks for analysts: earnings analysis, sector overviews, coverage initiation, model updates, morning notes, and thesis tracking.',
    icon: 'TrendingUp',
    categories: ['equity-research', 'finance-accounting', 'data-reporting'],
  },
  // 19 playbook matches (investment-banking + finance-accounting)
  {
    id: 'investment-bankers',
    name: 'Investment Bankers',
    title: 'Claude for Investment Banking',
    description: 'Build pitch decks, CIMs, merger models, buyer lists, and manage deal execution workflows.',
    seoDescription: 'How to use Claude for investment banking — Claude Code playbooks for bankers: pitch decks, CIMs, merger models, LBO models, DCF valuation, buyer lists, and deal process management.',
    icon: 'Building',
    categories: ['investment-banking', 'finance-accounting', 'executive-strategy'],
  },
  // 10 playbook matches
  {
    id: 'private-equity',
    name: 'Private Equity Professionals',
    title: 'Claude for Private Equity',
    description: 'Screen deals, run due diligence, draft IC memos, and build value creation plans.',
    seoDescription: 'How to use Claude for private equity — Claude Code playbooks for PE professionals: deal sourcing, due diligence, IC memos, portfolio monitoring, returns analysis, and value creation planning.',
    icon: 'Landmark',
    categories: ['private-equity', 'finance-accounting', 'executive-strategy'],
  },
  // 6 playbook matches
  {
    id: 'wealth-managers',
    name: 'Wealth Managers & Advisors',
    title: 'AI Tools for Wealth Managers & Advisors',
    description: 'Generate client reports, build financial plans, rebalance portfolios, and optimize tax strategies.',
    seoDescription: 'Claude Code playbooks for wealth managers and financial advisors — client reporting, financial planning, portfolio rebalancing, investment proposals, and tax-loss harvesting with AI.',
    icon: 'Wallet',
    categories: ['wealth-management', 'finance-accounting', 'finance'],
  },
  // 8 playbook matches
  {
    id: 'traders',
    name: 'Traders & Quant Analysts',
    title: 'AI Tools for Traders & Quant Analysts',
    description: 'Analyze fixed income, FX, options volatility, and build systematic trading strategies.',
    seoDescription: 'Claude Code playbooks for traders and quantitative analysts — bond relative value, FX carry trade, options volatility, swap curves, macro rates monitoring, and portfolio analysis with AI.',
    icon: 'BarChart3',
    categories: ['trading-markets', 'data-reporting', 'finance-accounting'],
  },
];

export function getPersonaById(id: string): PersonaInfo | undefined {
  return personas.find((p) => p.id === id);
}
