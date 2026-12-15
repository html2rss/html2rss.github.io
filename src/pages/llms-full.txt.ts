import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { generateLlmsFullTxt } from '../lib/llms';

export async function GET(context: APIContext) {
  const docs = await getCollection('docs');
  return new Response(generateLlmsFullTxt(docs, { siteUrl: context.site }), {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
