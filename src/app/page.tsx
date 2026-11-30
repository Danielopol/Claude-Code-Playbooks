import type { Metadata } from 'next';
import { HomeView, getHomeMetadata } from '@/components/HomeView';

// Static: /?page=N is rewritten to /listing/home/N by src/middleware.ts.
export const metadata: Metadata = getHomeMetadata(1);

export default function HomePage() {
  return <HomeView page={1} />;
}
