import type { Metadata } from 'next';
import { PlaybooksView, getPlaybooksMetadata } from '@/components/PlaybooksView';

// Static: filtered and paginated URLs are rewritten by src/middleware.ts.
export const metadata: Metadata = getPlaybooksMetadata({});

export default function PlaybooksPage() {
  return <PlaybooksView params={{}} />;
}
