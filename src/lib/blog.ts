import type { CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;
export const POSTS_PER_PAGE = 10;

export function getPostSlug(post: BlogPost): string {
  return post.id.replace(/^(ja|en)\//, '').replace(/\.md$/, '');
}

export function getPostUrl(post: BlogPost): string {
  const slug = getPostSlug(post);
  return post.data.lang === 'en' ? `/en/blog/${slug}/` : `/blog/${slug}/`;
}

export function sortPosts(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatPostDate(date: Date, lang: 'ja' | 'en'): string {
  return new Intl.DateTimeFormat(lang === 'ja' ? 'ja-JP' : 'en-US', {
    year: 'numeric',
    month: lang === 'ja' ? 'long' : 'short',
    day: 'numeric',
  }).format(date);
}

export function estimateReadingTime(markdown: string, lang: 'ja' | 'en'): number {
  const text = markdown.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[[^\]]*\]\([^)]*\)/g, '');
  if (lang === 'ja') {
    const japaneseChars = (text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu) ?? []).length;
    const latinWords = (text.match(/[A-Za-z0-9]+/g) ?? []).length;
    return Math.max(1, Math.ceil(japaneseChars / 500 + latinWords / 220));
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function getTagSlug(tag: string): string {
  return tag.normalize('NFKC').trim().toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

export function getTagUrl(tag: string, lang: 'ja' | 'en'): string {
  return lang === 'en' ? `/en/blog/tags/${encodeURIComponent(getTagSlug(tag))}/` : `/blog/tags/${encodeURIComponent(getTagSlug(tag))}/`;
}

/** Find the published counterpart of an article in the other language. */
export function findTranslatedPost(post: BlogPost, posts: BlogPost[]): BlogPost | undefined {
  const key = post.data.translationKey;
  if (!key) return undefined;
  return posts.find((candidate) =>
    candidate.id !== post.id &&
    candidate.data.lang !== post.data.lang &&
    !candidate.data.draft &&
    candidate.data.translationKey === key
  );
}
