import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

/**
 * The "Publish" button in playbook submission emails.
 *
 * The email links to /api/submissions/publish with the submission's ID and a
 * signature. That page asks for confirmation, then starts the Claude scheduled
 * task at PLAYBOOK_REVIEW_FIRE_URL (wrangler.jsonc), which finds the email by
 * its ID, assesses it and asks the owner whether to convert it.
 *
 * PLAYBOOK_REVIEW_TOKEN (Worker secret) is that task's API token. It also signs
 * the links, so regenerating it makes the buttons in older emails stop working.
 * Without it, emails are sent with no button.
 */
const SITE_URL = 'https://www.claudecodehq.com';
const ID_PATTERN = /^[0-9a-f]{16}$/;

export function createSubmissionId(): string {
  return randomBytes(8).toString('hex');
}

function sign(id: string, token: string): string {
  return createHmac('sha256', token).update(`publish-submission:${id}`).digest('hex');
}

/** The button's link, or null when the review task is not configured. */
export function publishUrl(id: string): string | null {
  const token = process.env.PLAYBOOK_REVIEW_TOKEN;
  if (!token || !process.env.PLAYBOOK_REVIEW_FIRE_URL) return null;
  return `${SITE_URL}/api/submissions/publish?id=${id}&sig=${sign(id, token)}`;
}

export function isValidPublishLink(id: string, sig: string): boolean {
  const token = process.env.PLAYBOOK_REVIEW_TOKEN;
  if (!token || !ID_PATTERN.test(id) || !/^[0-9a-f]{64}$/.test(sig)) return false;
  return timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(sign(id, token), 'hex'));
}

/** Starts the review task. Returns the run's claude.ai link when there is one. */
export async function startReview(id: string): Promise<{ ok: boolean; status: number; url: string | null }> {
  const response = await fetch(process.env.PLAYBOOK_REVIEW_FIRE_URL!, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.PLAYBOOK_REVIEW_TOKEN}`,
      'anthropic-beta': 'experimental-cc-routine-2026-04-01',
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json',
    },
    // Only the ID: the submission is a stranger's text, so the task reads it
    // from the email as untrusted content instead of receiving it here.
    body: JSON.stringify({ text: `Submission ID: ${id}` }),
  });
  if (!response.ok) {
    console.error('Review task error:', response.status, await response.text());
    return { ok: false, status: response.status, url: null };
  }
  const data = (await response.json().catch(() => null)) as { claude_code_session_url?: unknown } | null;
  const url = data?.claude_code_session_url;
  return {
    ok: true,
    status: response.status,
    url: typeof url === 'string' && /^https:\/\/claude\.ai\/[\w/-]+$/.test(url) ? url : null,
  };
}
