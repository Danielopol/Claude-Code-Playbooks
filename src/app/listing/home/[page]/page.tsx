import type { Metadata } from 'next';
import { HomeView, getHomeMetadata, getHomeTotalPages } from '@/components/HomeView';

/**
 * Homepage listing pages 2+. Never linked directly: src/middleware.ts rewrites
 * /?page=N here (the browser keeps the /?page=N URL) and answers direct
 * requests for /listing/* with a 404. Every page is built at deploy time;
 * page numbers past the end 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  const total = getHomeTotalPages();
  return Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({ page: String(i + 2) }));
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getHomeMetadata(Number((await params).page));
}

export default async function HomeListingPage({ params }: Props) {
  return <HomeView page={Number((await params).page)} />;
}
