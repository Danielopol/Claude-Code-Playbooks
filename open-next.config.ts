import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
import doQueue from '@opennextjs/cloudflare/overrides/queue/do-queue';

export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: doQueue,
  // Answer cached pages from OpenNext's small routing bundle, before the
  // Next.js server is imported. Most requests are cache hits (playbook pages
  // render once per deploy), and loading the server on a cold isolate just to
  // return them was most of the Worker's CPU time. Cache hits carry
  // `x-opennext-cache: HIT` instead of `x-nextjs-cache: HIT`.
  enableCacheInterception: true,
});
