import type { Metadata } from 'next';
import { categories } from '@/lib/categories';
import {
  PlaybooksView,
  getPlaybooksMetadata,
  getPlaybooksTotalPages,
  type PlaybooksParams,
} from '@/components/PlaybooksView';

/**
 * /playbooks?category=X&page=N, built at deploy time. Never linked directly:
 * src/middleware.ts rewrites those URLs here (category "all" = no category
 * filter) and answers direct requests for /listing/* with a 404. Unknown
 * category/page combinations 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return ['all', ...categories.map((c) => c.id)].flatMap((category) =>
    Array.from({ length: getPlaybooksTotalPages(category) }, (_, i) => ({
      category,
      page: String(i + 1),
    })),
  );
}

type Props = { params: Promise<{ category: string; page: string }> };

function toListingParams({ category, page }: { category: string; page: string }): PlaybooksParams {
  return { category: category === 'all' ? undefined : category, page };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getPlaybooksMetadata(toListingParams(await params));
}

export default async function PlaybooksListingPage({ params }: Props) {
  return <PlaybooksView params={toListingParams(await params)} />;
}
