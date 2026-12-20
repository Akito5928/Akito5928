import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPostUrl, sortPosts, type BlogPost } from '../../lib/blog';
import { siteConfig } from '../../config/site';
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
export const GET: APIRoute = async () => {
  const posts=sortPosts(await getCollection('blog',({data})=>data.lang==='en'&&!data.draft));
  const items=posts.map((p: BlogPost)=>{const url=new URL(getPostUrl(p),siteConfig.url).href;return '<item><title>'+esc(p.data.title)+'</title><link>'+esc(url)+'</link><guid isPermaLink="true">'+esc(url)+'</guid><description>'+esc(p.data.description)+'</description><pubDate>'+p.data.pubDate.toUTCString()+'</pubDate></item>';}).join('');
  const xml='<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>'+esc(siteConfig.name)+' - Blog (English)</title><link>'+siteConfig.url+'/en/blog/</link><description>'+esc(siteConfig.description)+'</description><language>en</language>'+items+'</channel></rss>';
  return new Response(xml,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
};