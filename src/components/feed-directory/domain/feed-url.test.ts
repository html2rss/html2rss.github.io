import { describe, expect, it } from 'vitest';
import { buildFeedPageUrl, buildFeedUrl } from './feed-url';

const plain = { path: '/anthropic.com/news.rss', parameterSchema: {} };
const parameterized = { path: '/example.com/search.rss', parameterSchema: { q: { type: 'string' } } };

describe('buildFeedPageUrl', () => {
  it('points at the instance feed page for a parameterless feed', () => {
    expect(buildFeedPageUrl('https://example.test', plain)).toBe(
      'https://example.test/#/feed/anthropic.com/news.rss'
    );
  });

  it('keeps the raw feed URL when the entry takes parameters, because the hash route drops query strings', () => {
    expect(buildFeedPageUrl('https://example.test', parameterized, { q: 'ruby' })).toBe(
      'https://example.test/example.com/search.rss?q=ruby'
    );
    expect(buildFeedPageUrl('https://example.test', parameterized)).toBe(
      'https://example.test/example.com/search.rss'
    );
  });
});

describe('buildFeedUrl', () => {
  it('stays the raw feed URL for copy and OPML', () => {
    expect(buildFeedUrl('https://example.test', plain)).toBe('https://example.test/anthropic.com/news.rss');
  });
});
