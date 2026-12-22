/**
 * Minimal Claude Message Batches client via raw HTTP — no SDK dependency,
 * since this pipeline is standalone tooling separate from the Next.js app.
 *
 * Batch API: 50% off standard pricing, up to 100,000 requests per batch,
 * results usually land well under the 24h SLA. The right fit for a
 * one-shot classification job over tens of thousands of items where nothing
 * needs to be interactive.
 */

const API = 'https://api.anthropic.com/v1';
const VERSION = '2023-06-01';

function apiKey() {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    throw new Error(
      'ANTHROPIC_API_KEY is not set. Export it before running a classification stage.'
    );
  }
  return key;
}

async function req(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      'x-api-key': apiKey(),
      'anthropic-version': VERSION,
      'content-type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Anthropic API ${res.status} on ${method} ${path}: ${text.slice(0, 500)}`);
  }
  return res.json();
}

/** requests: [{custom_id, params: {model, max_tokens, system, messages}}] */
export async function createBatch(requests) {
  if (requests.length > 100000) {
    throw new Error(`Batch of ${requests.length} exceeds the 100,000-request limit — split it.`);
  }
  return req('/messages/batches', { method: 'POST', body: { requests } });
}

export async function getBatch(batchId) {
  return req(`/messages/batches/${batchId}`);
}

export async function cancelBatch(batchId) {
  return req(`/messages/batches/${batchId}/cancel`, { method: 'POST' });
}

/**
 * Poll until the batch reaches a terminal processing_status, logging
 * per-status counts as they change so a long wait isn't silent.
 */
export async function pollBatch(batchId, { intervalMs = 20000, onTick } = {}) {
  let last = '';
  while (true) {
    const batch = await getBatch(batchId);
    const counts = batch.request_counts ?? {};
    const line = `processing=${counts.processing ?? 0} succeeded=${counts.succeeded ?? 0} errored=${counts.errored ?? 0} canceled=${counts.canceled ?? 0} expired=${counts.expired ?? 0}`;
    if (line !== last) {
      onTick?.(batch, line);
      last = line;
    }
    if (batch.processing_status === 'ended') return batch;
    await new Promise((r) => setTimeout(r, intervalMs));
  }
}

/**
 * Stream results as {custom_id, result} — result.type is 'succeeded' |
 * 'errored' | 'canceled' | 'expired'; on success, result.message.content is
 * the normal Messages API content array. Results arrive in NO guaranteed
 * order — always key by custom_id, never by position.
 */
export async function* streamResults(resultsUrl) {
  const res = await fetch(resultsUrl, {
    headers: { 'x-api-key': apiKey(), 'anthropic-version': VERSION },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch batch results: ${res.status}`);
  }
  const text = await res.text(); // results.jsonl bodies are far smaller than corpus.jsonl — fine to buffer
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    try {
      yield JSON.parse(line);
    } catch {
      /* skip malformed */
    }
  }
}

/** Extract the first text block from a successful batch result message. */
export function resultText(result) {
  if (result?.type !== 'succeeded') return null;
  const block = result.message?.content?.find((b) => b.type === 'text');
  return block?.text ?? null;
}
