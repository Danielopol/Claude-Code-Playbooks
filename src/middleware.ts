import { NextResponse, type NextRequest } from 'next/server';
import { categories } from '@/lib/categories';

const CATEGORY_IDS = new Set<string>(categories.map((c) => c.id));

function notFound() {
  return new NextResponse('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
}

/** ?page= as a number, or 1 when it is missing or not a plain number. */
function pageParam(value: string | null): number {
  return value && /^\d{1,4}$/.test(value) ? Math.max(1, parseInt(value, 10)) : 1;
}

function rewrite(request: NextRequest, pathname: string, keepQuery = false) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  if (!keepQuery) url.search = '';
  return NextResponse.rewrite(url);
}

/**
 * - /_content/* holds the raw playbook MDX in the Cloudflare static assets,
 *   where src/lib/playbooks.ts reads it through the ASSETS binding. That
 *   binding bypasses this middleware; public requests don't, so they get a 404
 *   and the raw files never become indexable duplicates. wrangler.jsonc sends
 *   this path to the Worker first (run_worker_first) so this runs before the
 *   asset lookup.
 *
 * - The homepage and /playbooks listings are static so the Worker answers them
 *   from the cache. Their ?page= and ?category= variants are rewritten to
 *   static pages under /listing (the browser keeps the original URL); only
 *   ?q= searches render per request. /listing itself is never public.
 */
export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname.startsWith('/_content/') || pathname === '/listing' || pathname.startsWith('/listing/')) {
    return notFound();
  }

  const page = pageParam(searchParams.get('page'));

  if (pathname === '/') {
    return page > 1 ? rewrite(request, `/listing/home/${page}`) : NextResponse.next();
  }

  if (pathname === '/playbooks') {
    const query = searchParams.get('q');
    const category = searchParams.get('category');
    if (query || (category && !CATEGORY_IDS.has(category))) {
      return rewrite(request, '/listing/search', true);
    }
    if (category || page > 1) {
      return rewrite(request, `/listing/playbooks/${category || 'all'}/${page}`);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/playbooks', '/listing', '/listing/:path*', '/_content/:path*'],
};
