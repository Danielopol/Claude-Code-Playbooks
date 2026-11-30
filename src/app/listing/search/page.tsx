import type { Metadata } from 'next';
import { PlaybooksView, getPlaybooksMetadata, type PlaybooksParams } from '@/components/PlaybooksView';

/**
 * /playbooks?q=... searches (and unknown ?category= values), rendered per
 * request because the query is open-ended. src/middleware.ts rewrites them
 * here, keeping the query string.
 */
type Props = { searchParams: Promise<PlaybooksParams> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return getPlaybooksMetadata(await searchParams);
}

export default async function PlaybooksSearchPage({ searchParams }: Props) {
  return <PlaybooksView params={await searchParams} />;
}
