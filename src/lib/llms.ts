import { composeSnippets } from '../data/docker';

/**
 * Pure generator for /llms.txt and /llms-full.txt (llmstxt.org).
 * Routes in src/pages load the `docs` collection and pass entries here.
 * Section order is the curation: first matching prefix wins.
 */

export interface LlmsDoc {
  id: string;
  body?: string;
  data: { title: string; description?: string; draft?: boolean; sidebar?: { order?: number } };
}

export interface LlmsOptions {
  siteUrl?: string | URL;
}

interface Section {
  title: string;
  /** Exact doc id, or a directory prefix ending in "/". */
  prefixes: string[];
}

const SITE_NAME = 'html2rss';
const SUMMARY =
  "html2rss brings back RSS. It's an open source project with decentralised instances. These instances generate RSS feeds for websites which do not offer them.";

/** Keeps the Feed Directory (a client-side app, not prose) out of both files. */
export const EXCLUDED_PREFIXES = ['feed-directory', 'index'];

const SECTIONS: Section[] = [
  { title: 'Getting Started', prefixes: ['getting-started'] },
  { title: 'Guides', prefixes: ['guides/'] },
  { title: 'How It Works', prefixes: ['how-it-works/'] },
  { title: 'Reference', prefixes: ['reference/'] },
  { title: 'Troubleshooting', prefixes: ['troubleshooting'] },
  { title: 'Optional', prefixes: ['about/', 'get-involved/'] },
];

const COMPONENTS = 'Aside|Steps|Tabs|TabItem|Card|CardGrid|LinkButton|FeedDirectory';

function resolveBaseUrl(siteUrl?: string | URL): string {
  return (siteUrl ?? 'https://html2rss.github.io').toString().replace(/\/$/, '');
}

function normalizeId(id: string): string {
  return id.replace(/\/index$/, '').replace(/^index$/, '');
}

function matches(id: string, prefix: string): boolean {
  const norm = normalizeId(id);
  return prefix.endsWith('/') ? norm === prefix.slice(0, -1) || norm.startsWith(prefix) : norm === prefix;
}

/** Canonical page URL: trailing slash, absolute. */
export function absoluteUrl(baseUrl: string, path: string): string {
  const bare = path.replace(/^\/+|\/+$/g, '');
  return bare ? `${baseUrl}/${bare}/` : `${baseUrl}/`;
}

/** Root-relative links become absolute; relative images collapse to alt text. */
export function rewriteMarkdownLinks(body: string, baseUrl: string): string {
  let text = body.replace(/!\[([^\]]*)\]\((?:\.\.?\/)[^)]+\)/g, '$1');
  text = text.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_m, label: string, path: string) => {
    const cut = path.search(/[?#]/);
    const pathname = cut === -1 ? path : path.slice(0, cut);
    const suffix = cut === -1 ? '' : path.slice(cut);
    return `[${label}](${absoluteUrl(baseUrl, pathname)}${suffix})`;
  });
  return text;
}

function dedent(code: string): string {
  const lines = code.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join('\n');
}

/** Template-literal escapes the author meant literally stay as written, except the three that quote. */
function unescapeTemplate(raw: string): string {
  return raw.replace(/\\([\\`$])/g, '$1');
}

/** `code={"a\n" + 'b'}` form: join the string literals. */
function joinStringLiterals(expr: string): string {
  const literal = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/g;
  return [...expr.matchAll(literal)]
    .map((m) => (m[1] ?? m[2]).replace(/\\(.)/g, (_e, c: string) => (c === 'n' ? '\n' : c)))
    .join('');
}

function fence(lang: string, code: string, indent: string): string {
  return [`\`\`\`${lang}`, ...code.split('\n'), '\`\`\`']
    .map((l, n) => (n === 0 || !l ? l : indent + l))
    .join('\n');
}

/** Replace `<DockerComposeSnippet variant="x" />` with the variant's yaml; an unknown variant throws. */
function renderComposeSnippets(chunk: string): string {
  return chunk.replace(
    /^([ \t]*)<DockerComposeSnippet\s+variant="([^"]*)"\s*\/>/gm,
    (_m, indent: string, variant: string) => {
      if (!Object.hasOwn(composeSnippets, variant))
        throw new Error(`Unknown DockerComposeSnippet variant: ${variant}`);
      return indent + fence('yaml', composeSnippets[variant as keyof typeof composeSnippets], indent);
    }
  );
}

/** Replace `<Code code={...} lang="x" />` with a fenced block. */
function renderCodeComponents(body: string): string {
  let out = '';
  let i = 0;
  const open = /<Code\s+code=\{(\s*`)?/g;
  for (let m = open.exec(body); m; m = open.exec(body)) {
    let j = m.index + m[0].length;
    const start = j;
    let code: string;
    if (m[1]) {
      while (j < body.length && body[j] !== '`') j += body[j] === '\\' ? 2 : 1;
      code = unescapeTemplate(body.slice(start, j));
    } else {
      j = body.indexOf('\n  }', j);
      if (j === -1) break;
      code = joinStringLiterals(body.slice(start, j));
    }
    const end = body.indexOf('/>', j);
    if (end === -1) break;
    const lang = body.slice(j, end).match(/lang="([^"]*)"/)?.[1] ?? '';
    const lineStart = body.lastIndexOf('\n', m.index) + 1;
    const lead = body.slice(lineStart, m.index);
    const indent = /^[ \t]*$/.test(lead) ? lead : '';
    out += `${body.slice(i, m.index)}${fence(lang, dedent(code), indent)}`;
    i = end + 2;
    open.lastIndex = i;
  }
  return out + body.slice(i);
}

/** MDX to plain Markdown: drops imports/exports and unrenderable components, keeps their text. */
export function mdxToMarkdown(body: string): string {
  const tag = new RegExp(`<(${COMPONENTS})\\b(?:[^>"'{/]|/(?!>)|"[^"]*"|'[^']*'|\\{[^}]*\\})*(/?)>`, 'g');
  // Odd chunks are fenced code and pass through untouched.
  const text = renderCodeComponents(body)
    .split(/(^[ \t]*```[\s\S]*?^[ \t]*```[^\n]*$)/m)
    .map((chunk, n) =>
      n % 2
        ? chunk
        : renderComposeSnippets(chunk)
            .replace(/^(?:import|export)\s.*$/gm, '')
            .replace(tag, (_m, name: string, self: string) => (self ? '' : `<${name}>`))
    )
    .join('');
  const out: string[] = [];
  let fenced = false;
  let depth = 0;
  for (const line of text.split('\n')) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    const tag = line.match(new RegExp(`^\\s*<(/?)(${COMPONENTS})>\\s*$`));
    if (tag && !fenced) {
      depth += tag[1] ? -1 : 1;
      depth = Math.max(depth, 0);
      continue;
    }
    out.push(fenced || !depth ? line : line.replace(new RegExp(`^ {1,${depth * 2}}`), ''));
  }
  return out
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function curated(docs: LlmsDoc[]): { section: Section; docs: LlmsDoc[] }[] {
  const visible = docs.filter(
    (d) =>
      !d.data.draft &&
      !EXCLUDED_PREFIXES.some((p) => normalizeId(d.id) === p || normalizeId(d.id).startsWith(`${p}/`))
  );
  const claimed = new Set<string>();
  return SECTIONS.map((section) => {
    const picked: LlmsDoc[] = [];
    for (const prefix of section.prefixes) {
      const hits = visible
        .filter((d) => !claimed.has(d.id) && matches(d.id, prefix))
        .sort(
          (a, b) =>
            (a.data.sidebar?.order ?? 999) - (b.data.sidebar?.order ?? 999) || a.id.localeCompare(b.id)
        );
      hits.forEach((d) => claimed.add(d.id));
      picked.push(...hits);
    }
    return { section, docs: picked };
  }).filter((s) => s.docs.length);
}

function pageUrl(baseUrl: string, doc: LlmsDoc): string {
  return absoluteUrl(baseUrl, normalizeId(doc.id));
}

/** Tells an agent when to read these docs and when to run html2rss itself. */
function whenToUse(baseUrl: string): string[] {
  const url = (path: string) => absoluteUrl(baseUrl, path);
  return [
    '## When to use',
    '',
    `- Read these docs to learn how html2rss works, write a feed config, or deploy an html2rss-web instance.`,
    `- To turn a page into a feed now, run html2rss: the \`html2rss\` CLI or Ruby gem ([Install the CLI](${url('guides/install-the-cli')})), or \`html2rss mcp\` from an MCP client ([MCP server](${url('reference/mcp')})).`,
    `- To create feeds on a running html2rss-web instance, call its JSON API under \`/api/v1\` ([HTTP API](${url('reference/web/api')})); the contract is \`/openapi.yaml\` on the instance.`,
  ];
}

export function generateLlmsTxt(docs: LlmsDoc[], options: LlmsOptions = {}): string {
  const baseUrl = resolveBaseUrl(options.siteUrl);
  const lines = [`# ${SITE_NAME}`, '', `> ${SUMMARY}`, '', ...whenToUse(baseUrl), ''];
  for (const { section, docs: sectionDocs } of curated(docs)) {
    lines.push(`## ${section.title}`, '');
    for (const doc of sectionDocs) {
      const desc = doc.data.description ? `: ${doc.data.description}` : '';
      lines.push(`- [${doc.data.title}](${pageUrl(baseUrl, doc)})${desc}`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

export function generateLlmsFullTxt(docs: LlmsDoc[], options: LlmsOptions = {}): string {
  const baseUrl = resolveBaseUrl(options.siteUrl);
  const lines = [`# ${SITE_NAME}`, '', `> ${SUMMARY}`, ''];
  for (const { docs: sectionDocs } of curated(docs)) {
    for (const doc of sectionDocs) {
      const body = rewriteMarkdownLinks(mdxToMarkdown(doc.body ?? ''), baseUrl);
      lines.push(`## ${doc.data.title}`, '', `Source: ${pageUrl(baseUrl, doc)}`, '', body, '');
    }
  }
  return lines.join('\n');
}
