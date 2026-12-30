import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  EXCLUDED_PREFIXES,
  generateLlmsFullTxt,
  generateLlmsTxt,
  mdxToMarkdown,
  rewriteMarkdownLinks,
  type LlmsDoc,
} from './llms';

const doc = (id: string, title: string, body = '', extra: Partial<LlmsDoc['data']> = {}): LlmsDoc => ({
  id,
  body,
  data: { title, description: `${title} desc`, ...extra },
});

const docs: LlmsDoc[] = [
  doc('about', 'About'),
  doc('reference/cli', 'Install gem'),
  doc('guides/deploy', 'Deployment'),
  doc('feed-directory', 'Feed Directory', 'SECRET-DIRECTORY'),
  doc('guides/customize-a-feed', 'Customize'),
  doc(
    'getting-started',
    'Getting Started',
    'import { Code } from "x";\n\nSee [Deploy](/guides/deploy/).\n\n<Code\n  code={`\n  docker compose up -d\n`}\n  lang="bash"\n/>'
  ),
  doc('how-it-works', 'Pipeline'),
  doc('draft-page', 'Draft', '', { draft: true }),
];

describe('generateLlmsTxt', () => {
  const out = generateLlmsTxt(docs, { siteUrl: 'https://example.org' });
  it('starts with H1, then a blockquote summary, then H2 link lists with absolute URLs', () => {
    const lines = out.split('\n');
    expect(lines[0]).toBe('# html2rss');
    expect(lines[2]).toMatch(/^> .+/);
    expect(out).toContain(
      '## Getting Started\n\n- [Getting Started](https://example.org/getting-started/): Getting Started desc'
    );
    expect(out).toContain('- [Pipeline](https://example.org/how-it-works/)');
  });
  it('tells agents when to read the docs and when to run html2rss', () => {
    expect(out).toMatch(/^## When to use\n\n- Read these docs/m);
    expect(out).toContain('[MCP server](https://example.org/reference/mcp/)');
    expect(out).toContain('[HTTP API](https://example.org/reference/web/api/)');
  });
  it('excludes feed-directory and drafts', () => {
    expect(out).not.toMatch(/feed-directory|Feed Directory|Draft/);
  });
  it('follows the curated order and ends with Optional', () => {
    const heads = out.match(/^## .+$/gm);
    expect(heads).toEqual([
      '## When to use',
      '## Getting Started',
      '## Guides',
      '## How It Works',
      '## Reference',
      '## Optional',
    ]);
    expect(out.indexOf('Customize')).toBeLessThan(out.indexOf('Pipeline]'));
  });
});

describe('generateLlmsFullTxt', () => {
  const out = generateLlmsFullTxt(docs, { siteUrl: 'https://example.org' });
  it('emits each page under an H2 with a source line, in curated order', () => {
    expect(out).toContain('## Getting Started\n\nSource: https://example.org/getting-started/');
    expect(out.indexOf('## Getting Started')).toBeLessThan(out.indexOf('## Deployment'));
    expect(out.indexOf('## Deployment')).toBeLessThan(out.indexOf('## Install gem'));
  });
  it('renders code, drops imports, absolutizes links, omits feed-directory', () => {
    expect(out).toContain('```bash\ndocker compose up -d\n```');
    expect(out).not.toContain('import {');
    expect(out).toContain('[Deploy](https://example.org/guides/deploy/)');
    expect(out).not.toContain('SECRET-DIRECTORY');
  });
});

describe('mdxToMarkdown fences', () => {
  it('indents every fence line to the Code tag indentation', () => {
    const out = mdxToMarkdown('- Check:\n  <Code code={`a\nb`} lang="bash" />\n- Next');
    expect(out).toBe('- Check:\n  ```bash\n  a\n  b\n  ```\n- Next');
  });
  it('leaves fenced blocks verbatim', () => {
    const fence = '```js\nimport x from "y";\nexport const y = 1;\n<Card title="t">\n```';
    expect(mdxToMarkdown(`${fence}\n\ntext`)).toBe(`${fence}\n\ntext`);
  });
  it('strips tags whose attributes contain >', () => {
    expect(mdxToMarkdown('<Card title="a > b" onx={(x) => x}>\nHi\n</Card>')).toBe('Hi');
  });
});

describe('helpers', () => {
  it('rewrites links and drops relative images', () => {
    expect(rewriteMarkdownLinks('[a](/x/#h) ![alt](./i.png)', 'https://e.org')).toBe(
      '[a](https://e.org/x/#h) alt'
    );
  });
  it('strips component tags but keeps their text', () => {
    expect(mdxToMarkdown('<Aside>\n  Careful.\n</Aside>')).toBe('Careful.');
  });
});

describe('real docs collection', () => {
  const root = new URL('../content/docs/', import.meta.url);
  const ids = (readdirSync(root, { recursive: true }) as string[])
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => f.replace(/\.mdx?$/, '').replace(/\/index$/, ''));

  it('maps every non-excluded page to a section', () => {
    const real = ids.filter((id) => !EXCLUDED_PREFIXES.some((p) => id === p || id.startsWith(`${p}/`)));
    const out = generateLlmsTxt(
      real.map((id) => doc(id, id)),
      { siteUrl: 'https://example.org' }
    );
    const missing = real.filter((id) => !out.includes(`https://example.org/${id}/)`));
    expect(missing).toEqual([]);
  });
});

describe('mdxToMarkdown DockerComposeSnippet', () => {
  it('renders the variant as an indented yaml fence', () => {
    const out = mdxToMarkdown('- Run:\n  <DockerComposeSnippet variant="secure" />\n- Next');
    expect(out).toMatch(/^- Run:\n {2}```yaml\n {2}services:/);
    expect(out).toContain('html2rss/web:1');
    expect(out).toContain('html2rss/botasaurus-scrape-api:latest');
    expect(out).toContain('  ```\n- Next');
  });
  it('throws on an unknown variant', () => {
    expect(() => mdxToMarkdown('<DockerComposeSnippet variant="nope" />')).toThrow(/nope/);
  });
});
