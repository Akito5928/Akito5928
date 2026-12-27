import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const settingsPath = resolve(root, 'src/config/projects.json');
const cachePath = resolve(root, 'src/data/projects-cache.json');
const owner = process.env.GITHUB_PROJECTS_OWNER || 'Akito5928';
const apiBase = 'https://api.github.com';

const settings = JSON.parse(await readFile(settingsPath, 'utf8'));
const previousCache = JSON.parse(await readFile(cachePath, 'utf8'));
const include = new Set(settings.include || []);
const exclude = new Set(settings.exclude || []);
const featuredOrder = new Map((settings.featured || []).map((name, index) => [name, index]));

function safeHomepage(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

async function fetchRepositories() {
  const repositories = [];
  for (let page = 1; ; page += 1) {
    const url = new URL(`${apiBase}/users/${encodeURIComponent(owner)}/repos`);
    url.search = new URLSearchParams({
      type: 'public',
      sort: 'updated',
      direction: 'desc',
      per_page: '100',
      page: String(page),
    }).toString();

    const response = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'Akitos-Website-Projects-Sync',
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}: ${response.statusText}`);
    }

    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error('GitHub API returned an unexpected response.');
    repositories.push(...batch);
    if (batch.length < 100) break;
  }
  return repositories;
}

function normalize(repository) {
  return {
    name: repository.name,
    fullName: repository.full_name,
    url: repository.html_url,
    description: repository.description || null,
    language: repository.language || null,
    stars: Number.isFinite(repository.stargazers_count) ? repository.stargazers_count : null,
    forks: Number.isFinite(repository.forks_count) ? repository.forks_count : null,
    updatedAt: repository.updated_at || null,
    pushedAt: repository.pushed_at || null,
    topics: Array.isArray(repository.topics) ? repository.topics : [],
    homepage: safeHomepage(repository.homepage),
    featured: featuredOrder.has(repository.name),
  };
}

try {
  const repositories = await fetchRepositories();
  const valid = repositories.filter((repository) => {
    const name = repository.name;
    const isOwner = repository.owner?.login?.toLowerCase() === owner.toLowerCase();
    const isPublic = repository.private === false && repository.visibility !== 'private';
    const isEligible = (repository.topics || []).includes(settings.topic) || include.has(name);
    return isOwner && isPublic && !repository.archived && !repository.fork &&
      !exclude.has(name) && isEligible;
  });

  const normalized = valid.map(normalize).sort((a, b) => {
    const aRank = featuredOrder.has(a.name) ? featuredOrder.get(a.name) : Number.MAX_SAFE_INTEGER;
    const bRank = featuredOrder.has(b.name) ? featuredOrder.get(b.name) : Number.MAX_SAFE_INTEGER;
    if (aRank !== bRank) return aRank - bRank;
    const pushedDifference = Date.parse(b.pushedAt || '') - Date.parse(a.pushedAt || '');
    if (Number.isFinite(pushedDifference) && pushedDifference !== 0) return pushedDifference;
    return a.name.localeCompare(b.name);
  });

  const cache = {
    generatedAt: new Date().toISOString(),
    source: 'github',
    repositories: normalized,
  };
  await writeFile(cachePath, `${JSON.stringify(cache, null, 2)}\n`, 'utf8');
  console.log(`Synced ${normalized.length} portfolio repositories from GitHub.`);
} catch (error) {
  if (Array.isArray(previousCache.repositories) && previousCache.repositories.length > 0) {
    console.warn('GitHub project sync failed; keeping the last known-good cache.');
    console.warn(error instanceof Error ? error.message : String(error));
    process.exitCode = 0;
  } else {
    console.error('GitHub project sync failed and no usable cache exists.');
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
