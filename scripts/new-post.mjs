import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const [lang, rawSlug] = process.argv.slice(2);
if (!['ja', 'en'].includes(lang) || !rawSlug) {
  console.error('Usage: npm run new:post -- <ja|en> <slug>');
  process.exit(1);
}

const slug = rawSlug.toLowerCase();
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('Slug must contain lowercase letters, numbers, and single hyphens only.');
  process.exit(1);
}

const now = new Date();
const date = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
const directory = resolve('blog', lang);
const filename = `${date}-${slug}.md`;
const path = resolve(directory, filename);
const title = slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');

await mkdir(directory, { recursive: true });
try {
  await writeFile(path, `---
title: "${title}"
description: "記事の概要をここに書く"
pubDate: ${date}
lang: ${lang}
translationKey: ${slug}
tags: []
draft: true
---

## はじめに

ここから本文を書き始めましょう。

## 本文

## まとめ
`, { flag: 'wx' });
} catch (error) {
  if (error.code === 'EEXIST') {
    console.error(`File already exists: blog/${lang}/${filename}`);
    process.exit(1);
  }
  throw error;
}

console.log(`Created blog/${lang}/${filename}`);
console.log('Edit title and description, write your article, then set draft: false to publish.');
