import type { FeedDirectoryEntry } from './types';

export function buildFeedUrl(
  instanceUrl: string,
  entry: Pick<FeedDirectoryEntry, 'path'>,
  parameters: Record<string, string> = {}
): string {
  const url = new URL(entry.path, instanceUrl);
  for (const [key, value] of Object.entries(parameters)) {
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}

/**
 * Link for the primary RSS button: the instance's public feed page
 * (`{instance}/#/feed/<path>`). The hash route drops query strings, so an entry
 * that takes parameters keeps the raw feed URL. Copy and OPML use `buildFeedUrl`.
 */
export function buildFeedPageUrl(
  instanceUrl: string,
  entry: Pick<FeedDirectoryEntry, 'path' | 'parameterSchema'>,
  parameters: Record<string, string> = {}
): string {
  const feedUrl = new URL(buildFeedUrl(instanceUrl, entry, parameters));
  if (feedUrl.search || Object.keys(entry.parameterSchema).length > 0) return feedUrl.toString();

  const page = new URL('/', feedUrl);
  page.hash = `/feed/${feedUrl.pathname.replace(/^\//, '')}`;
  return page.toString();
}

export function formatInstanceLabel(instanceUrl: string): string {
  try {
    const parsed = new URL(instanceUrl);
    return parsed.host + parsed.pathname.replace(/\/$/, '');
  } catch {
    return instanceUrl;
  }
}
