import { NextRequest, NextResponse } from 'next/server';
import { isValidPublishLink, startReview } from '@/lib/submission-review';

/**
 * Opened from the "Publish" button in a submission email. GET only shows a
 * confirmation page, because mail scanners and link previews open links on
 * their own; the review starts on POST.
 */
export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id') ?? '';
  const sig = request.nextUrl.searchParams.get('sig') ?? '';
  if (!isValidPublishLink(id, sig)) return invalidLink();

  return page(
    'Review this submission?',
    `<p>Claude will assess submission <code>${id}</code> and ask you whether to convert it. Nothing is published until you merge the pull request.</p>
    <form method="post" action="/api/submissions/publish">
      <input type="hidden" name="id" value="${id}" />
      <input type="hidden" name="sig" value="${sig}" />
      <button type="submit">Start the review</button>
    </form>`
  );
}

export async function POST(request: NextRequest) {
  const form = await request.formData().catch(() => null);
  const id = String(form?.get('id') ?? '');
  const sig = String(form?.get('sig') ?? '');
  if (!isValidPublishLink(id, sig)) return invalidLink();

  const result = await startReview(id).catch((error) => {
    console.error('Review task error:', error);
    return { ok: false, status: 0, url: null };
  });

  if (!result.ok) {
    const reason =
      result.status === 429
        ? 'The hourly limit for reviews has been reached. Try again in an hour.'
        : 'Claude could not be started. Try again in a few minutes.';
    return page('The review did not start', `<p>${reason}</p>`, 502);
  }

  return page(
    'Review started',
    `<p>Claude is assessing submission <code>${id}</code>. It will ask you whether to convert it in your Claude project.</p>
    ${result.url ? `<p><a href="${result.url}">Open the review</a></p>` : ''}`
  );
}

function invalidLink() {
  return page(
    'This link does not work',
    '<p>The link is incomplete, or it was made before the review token was changed.</p>',
    403
  );
}

/** `body` is trusted HTML: callers only insert validated IDs, signatures and URLs. */
function page(title: string, body: string, status = 200) {
  return new NextResponse(
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title}</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0d1117; color: #e6edf3; font: 16px/1.5 system-ui, sans-serif; }
  main { max-width: 440px; padding: 32px 24px; }
  h1 { font-size: 24px; margin: 0 0 12px; }
  a { color: #22d3ee; }
  button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 6px; background: #22c55e; color: #0d1117; font: inherit; font-weight: 600; cursor: pointer; }
</style>
</head>
<body><main><h1>${title}</h1>${body}</main></body>
</html>`,
    {
      status,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'Referrer-Policy': 'no-referrer',
        'X-Robots-Tag': 'noindex',
      },
    }
  );
}
