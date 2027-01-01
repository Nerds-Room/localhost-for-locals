'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Code2,
  ExternalLink,
  GitFork,
  Globe,
  PlusCircle,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import directoryData from '@/data/directory.json';

interface Community {
  slug: string;
  name: string;
  tagline: string;
  website: string;
  location: string;
  maintainer: string;
  projectCount: number;
}

interface Project {
  id: string;
  name: string;
  tagline: string;
  repoUrl: string;
  demoUrl: string;
  category: string;
  stack: string[];
  license: string;
  hackathon: string;
  team: string[];
  needsContributors: boolean;
  communitySlug: string;
  communityName: string;
  communityWebsite: string;
}

const ALL_CATEGORIES = ['All', 'AI', 'Public Welfare', 'Web', 'Mobile', 'DevTools', 'Data'];

export function DirectoryClient({ embedMode = false }: { embedMode?: boolean }) {
  const searchParams = useSearchParams();
  const initialCommunity = searchParams.get('community') || 'all';

  const communities = directoryData.communities as Community[];
  const projects = directoryData.projects as Project[];

  const [selectedCommunity, setSelectedCommunity] = useState<string>(initialCommunity);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [onlyNeedsHelp, setOnlyNeedsHelp] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [showEmbedHelper, setShowEmbedHelper] = useState<boolean>(false);

  const activeCommunityObj = useMemo(
    () => communities.find((c) => c.slug === selectedCommunity) || null,
    [communities, selectedCommunity]
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (selectedCommunity !== 'all' && p.communitySlug !== selectedCommunity) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (onlyNeedsHelp && !p.needsContributors) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.tagline} ${p.stack.join(' ')} ${p.communityName} ${p.hackathon}`.toLowerCase();
      return hay.includes(q);
    });
  }, [projects, selectedCommunity, selectedCategory, onlyNeedsHelp, query]);

  const embedSlug = selectedCommunity === 'all' ? 'nerds-room' : selectedCommunity;

  return (
    <div className={embedMode ? 'mx-auto max-w-6xl px-4 py-5' : 'mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'}>
      {/* Header */}
      {!embedMode ? (
        <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <Sparkles className="h-4 w-4" />
              Nerds Room Open Directory · MIT &amp; Apache-2.0
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              localhost for locals
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Built on localhost by local builders, open to the world. {projects.length} project(s) across {communities.length} community(s).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowEmbedHelper((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              <Code2 className="h-4 w-4 text-purple-400" />
              Embed on Your Site
            </button>
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-500"
            >
              <PlusCircle className="h-4 w-4" />
              Submit / Community Prompt
            </Link>
          </div>
        </header>
      ) : (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h1 className="text-lg font-bold text-white">
              {activeCommunityObj ? `${activeCommunityObj.name} — Open-Source Projects` : 'localhost for locals'}
            </h1>
            {activeCommunityObj?.tagline && (
              <p className="text-xs text-slate-400">{activeCommunityObj.tagline}</p>
            )}
          </div>
          <a
            href={`/?community=${embedSlug}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:underline"
          >
            Full Directory <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )}

      {/* Embed Code Drawer */}
      {!embedMode && showEmbedHelper && (
        <div className="mb-6 rounded-xl border border-purple-500/30 bg-purple-950/20 p-4">
          <p className="text-xs font-semibold text-purple-300">
            Embed only {activeCommunityObj ? activeCommunityObj.name : embedSlug} projects on any community website:
          </p>
          <pre className="mt-2 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs text-slate-200">
{`<iframe src="https://localhost.nerdsroom.org/embed?community=${embedSlug}" width="100%" height="650" frameborder="0"></iframe>`}
          </pre>
        </div>
      )}

      {/* Filters */}
      <div className="mb-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, tech stack, hackathon..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedCommunity}
              onChange={(e) => setSelectedCommunity(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Communities ({projects.length})</option>
              {communities.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.projectCount})
                </option>
              ))}
            </select>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-300 md:col-span-3">
            <input
              type="checkbox"
              checked={onlyNeedsHelp}
              onChange={(e) => setOnlyNeedsHelp(e.target.checked)}
              className="rounded border-slate-600"
            />
            <Users className="h-3.5 w-3.5 text-emerald-400" />
            Looking for Contributors
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 py-14 text-center text-sm text-slate-400">
          No projects match your current filters.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((p) => (
            <article
              key={p.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-slate-700"
            >
              <div>
                <div className="mb-2 flex items-start justify-between gap-2">
                  <span className="rounded bg-blue-500/15 px-2 py-0.5 text-[11px] font-medium text-blue-300">
                    {p.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {p.needsContributors && (
                      <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                        Needs Help
                      </span>
                    )}
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                      {p.license}
                    </span>
                  </div>
                </div>

                <h2 className="text-base font-semibold text-white">{p.name}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{p.tagline}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.map((tech) => (
                    <span key={tech} className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] text-slate-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-slate-800 pt-3">
                <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    Community: <strong className="text-slate-200">{p.communityName}</strong>
                  </span>
                  {p.hackathon && <span>{p.hackathon}</span>}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                  >
                    <GitFork className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {embedMode && (
        <footer className="mt-6 text-center text-[11px] text-slate-500">
          Powered by{' '}
          <a href="https://github.com/Nerds-Room/localhost-for-locals" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
            localhost-for-locals
          </a>{' '}
          · Nerds Room
        </footer>
      )}
    </div>
  );
}
