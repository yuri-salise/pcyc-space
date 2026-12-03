import { cache } from 'react';

/**
 * One flag per request. Queries are memoized per request, so a second caller can receive
 * a fallback without running the failing query itself; the flag still reaches it.
 */
const requestReads = cache(() => ({ failed: false }));

/** Called by a query that hit an error and is about to return its fallback value. */
export function markReadFailed(): void {
  requestReads().failed = true;
}

/** True when any read in this request fell back after an error. */
export function readFailedThisRequest(): boolean {
  return requestReads().failed;
}
