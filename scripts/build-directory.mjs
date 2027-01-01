import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const communitiesDir = path.join(root, 'communities');
const blocklistPath = path.join(root, 'blocklist.json');
const outFile = path.join(root, 'src', 'data', 'directory.json');

const ALLOWED_CATEGORIES = new Set(['AI', 'Public Welfare', 'Web', 'Mobile', 'DevTools', 'Data']);
const ALLOWED_LICENSES = new Set(['MIT', 'Apache-2.0', 'BSD-3-Clause']);
const SLUG_REGEX = /^[a-z0-9-]+$/;

const blocklist = fs.existsSync(blocklistPath)
  ? JSON.parse(fs.readFileSync(blocklistPath, 'utf8'))
  : { blockedRepoUrls: [], blockedHandles: [], blockedKeywords: [] };

const blockedRepos = new Set((blocklist.blockedRepoUrls || []).map((u) => u.toLowerCase().trim()));
const blockedHandles = new Set((blocklist.blockedHandles || []).map((h) => h.toLowerCase().trim()));
const blockedKeywords = (blocklist.blockedKeywords || []).map((k) => k.toLowerCase().trim()).filter(Boolean);

const communities = [];
const projects = [];

if (fs.existsSync(communitiesDir)) {
  const dirs = fs.readdirSync(communitiesDir, { withFileTypes: true }).filter((d) => d.isDirectory());

  for (const dir of dirs) {
    const slug = dir.name;
    if (!SLUG_REGEX.test(slug)) {
      throw new Error(`Invalid community slug "${slug}". Must match ^[a-z0-9-]+$`);
    }

    const commFile = path.join(communitiesDir, slug, 'community.json');
    const projFile = path.join(communitiesDir, slug, 'projects.json');

    if (!fs.existsSync(commFile) || !fs.existsSync(projFile)) {
      throw new Error(`Community "${slug}" must contain both community.json and projects.json`);
    }

    const comm = JSON.parse(fs.readFileSync(commFile, 'utf8'));
    if (!comm.name || !comm.slug || comm.slug !== slug) {
      throw new Error(`community.json in "${slug}" must have matching "slug": "${slug}" and "name"`);
    }

    const list = JSON.parse(fs.readFileSync(projFile, 'utf8'));
    if (!Array.isArray(list)) {
      throw new Error(`projects.json in "${slug}" must be a JSON array`);
    }

    let validCount = 0;
    for (const p of list) {
      const repoUrl = String(p.repoUrl || '').trim();
      if (!repoUrl.startsWith('https://github.com/')) {
        throw new Error(`Invalid repoUrl "${repoUrl}" in "${slug}"`);
      }
      if (!ALLOWED_CATEGORIES.has(p.category)) {
        throw new Error(`Invalid category "${p.category}" in "${slug}" (${p.name})`);
      }
      if (!ALLOWED_LICENSES.has(p.license)) {
        throw new Error(`Unsupported license "${p.license}" in "${slug}" (${p.name}). Must be MIT, Apache-2.0, or BSD-3-Clause.`);
      }

      // Moderation blocklist check
      const lowerUrl = repoUrl.toLowerCase();
      const lowerText = `${p.name} ${p.tagline}`.toLowerCase();
      const teamHandles = Array.isArray(p.team) ? p.team : [];

      if (
        blockedRepos.has(lowerUrl) ||
        teamHandles.some((h) => blockedHandles.has(String(h).toLowerCase())) ||
        blockedKeywords.some((kw) => lowerText.includes(kw))
      ) {
        console.warn(`Blocked entry skipped: ${p.name} (${repoUrl})`);
        continue;
      }

      projects.push({
        id: `${slug}-${validCount + 1}`,
        name: p.name,
        tagline: p.tagline,
        repoUrl,
        demoUrl: p.demoUrl || '',
        category: p.category,
        stack: Array.isArray(p.stack) ? p.stack : [],
        license: p.license,
        hackathon: p.hackathon || '',
        team: teamHandles,
        needsContributors: Boolean(p.needsContributors),
        communitySlug: slug,
        communityName: comm.name,
        communityWebsite: comm.website || '',
      });
      validCount++;
    }

    communities.push({
      slug,
      name: comm.name,
      tagline: comm.tagline || '',
      website: comm.website || '',
      location: comm.location || '',
      maintainer: comm.maintainer || '',
      projectCount: validCount,
    });
  }
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(
  outFile,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      communities,
      projects,
    },
    null,
    2
  ),
  'utf8'
);

console.log(`Built directory.json: ${communities.length} community(s), ${projects.length} project(s).`);
