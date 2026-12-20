import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPostUrl, sortPosts } from '../lib/blog';
export const GET: APIRoute = async () => {
  const posts = sortPosts(await getCollection('blog', ({ data }) => !data.draft));
  const index = posts.map((post) => ({ title:post.data.title, description:post.data.description, body:post.body ?? '', url:getPostUrl(post), lang:post.data.lang, date:post.data.pubDate.toISOString(), tags:post.data.tags }));
  return new Response(JSON.stringify(index), { headers:{'Content-Type':'application/json; charset=utf-8'} });
};