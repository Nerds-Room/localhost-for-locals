'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Copy, ExternalLink, Sparkles } from 'lucide-react';

const COMMUNITY_PROMPT = `Build a clean, single-page Project Submission Form for our community "<COMMUNITY_NAME>" (slug: "<community-slug>").

Requirements:
1. Collect: Project Name, One-line Tagline (max 140 chars), Public GitHub Repo URL (https://github.com/...), Demo URL (optional), Category (AI | Public Welfare | Web | Mobile | DevTools | Data), Tech Stack tags, Open-Source License (MIT | Apache-2.0 | BSD-3-Clause), Hackathon Name, Team GitHub Handles, Looking for Contributors? (Yes/No), and Consent checkbox.
2. On submit (zero backend): output valid JSON matching localhost-for-locals schema + a "Submit to Open Directory" button opening:
   https://github.com/Nerds-Room/localhost-for-locals/issues/new?title=[Project]+<ProjectName>&body=<URL-encoded JSON>`;

export default function SubmitPage() {
  const [communitySlug, setCommunitySlug] = useState('nerds-room');
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [category, setCategory] = useState('AI');
  const [stack, setStack] = useState('Next.js, TypeScript');
  const [license, setLicense] = useState('MIT');
  const [hackathon, setHackathon] = useState('');
  const [team, setTeam] = useState('');
  const [needsContributors, setNeedsContributors] = useState(true);
  const [consent, setConsent] = useState(false);

  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const cleanSlug = useMemo(
    () => communitySlug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-') || 'nerds-room',
    [communitySlug]
  );

  const jsonPayload = useMemo(() => {
    const obj = {
      name: name.trim() || 'My Project',
      tagline: tagline.trim() || 'Short description of what it solves.',
      repoUrl: repoUrl.trim() || 'https://github.com/owner/repo',
      demoUrl: demoUrl.trim(),
      category,
      stack: stack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      license,
      hackathon: hackathon.trim(),
      team: team
        .split(',')
        .map((s) => s.trim().replace(/^@/, ''))
        .filter(Boolean),
      needsContributors,
    };
    return JSON.stringify(obj, null, 2);
  }, [name, tagline, repoUrl, demoUrl, category, stack, license, hackathon, team, needsContributors]);

  const issueUrl = useMemo(() => {
    const title = `[Project] ${name.trim() || 'New Submission'} (${cleanSlug})`;
    const body = `### Community Slug\n\`${cleanSlug}\`\n\n### Project JSON\n\`\`\`json\n${jsonPayload}\n\`\`\`\n\n- [x] Repo is public under ${license} and team consents to listing in localhost-for-locals.`;
    return `https://github.com/Nerds-Room/localhost-for-locals/issues/new?title=${encodeURIComponent(
      title
    )}&body=${encodeURIComponent(body)}`;
  }, [name, cleanSlug, jsonPayload, license]);

  const copyText = async (text: string, which: 'json' | 'prompt') => {
    await navigator.clipboard.writeText(text);
    if (which === 'json') {
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } else {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    }
  };

  const canSubmit = Boolean(name.trim() && tagline.trim() && repoUrl.startsWith('https://github.com/') && consent);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/" className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Directory
      </Link>

      <header className="mb-8 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
          <Sparkles className="h-4 w-4" />
          Zero-Backend Submission · MIT / Apache-2.0 Only
        </div>
        <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Submit a Project or Onboard a Community</h1>
        <p className="mt-1 text-sm text-slate-400">
          Generate a validated JSON entry and open a pre-filled GitHub Issue, or copy our AI Agent Prompt for your own club website.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form */}
        <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-5 lg:col-span-7">
          <h2 className="text-base font-semibold text-white">1. Project Details</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Community Slug *</label>
              <input
                value={communitySlug}
                onChange={(e) => setCommunitySlug(e.target.value)}
                placeholder="e.g. lucknow-ai-labs"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">Project Name *</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. SchemeSaathi"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400">One-Line Tagline *</label>
            <input
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              maxLength={140}
              placeholder="What problem does it solve?"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Public GitHub Repo URL *</label>
              <input
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/owner/repo"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">Live Demo URL (optional)</label>
              <input
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                {['AI', 'Public Welfare', 'Web', 'Mobile', 'DevTools', 'Data'].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">Open-Source License</label>
              <select
                value={license}
                onChange={(e) => setLicense(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                <option value="MIT">MIT</option>
                <option value="Apache-2.0">Apache-2.0</option>
                <option value="BSD-3-Clause">BSD-3-Clause</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">Hackathon / Event</label>
              <input
                value={hackathon}
                onChange={(e) => setHackathon(e.target.value)}
                placeholder="e.g. Pune Hacks"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Tech Stack (comma-separated)</label>
              <input
                value={stack}
                onChange={(e) => setStack(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">Builder GitHub Handles</label>
              <input
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                placeholder="e.g. aditya-texting"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={needsContributors}
              onChange={(e) => setNeedsContributors(e.target.checked)}
            />
            Looking for open-source contributors (&ldquo;Needs Help&rdquo; badge)
          </label>

          <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs text-slate-300">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
            <span>
              We retain 100% IP ownership. Our repo is public under <strong>{license}</strong> and we consent to listing it in{' '}
              <code>localhost-for-locals</code>.
            </span>
          </label>

          <div className="flex flex-wrap gap-2 pt-2">
            <a
              href={canSubmit ? issueUrl : '#'}
              target={canSubmit ? '_blank' : undefined}
              rel="noreferrer"
              onClick={(e) => {
                if (!canSubmit) e.preventDefault();
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white ${
                canSubmit ? 'bg-blue-600 hover:bg-blue-500' : 'cursor-not-allowed bg-slate-700 opacity-50'
              }`}
            >
              <ExternalLink className="h-4 w-4" />
              Submit to Open Directory (GitHub)
            </a>
            <button
              onClick={() => copyText(jsonPayload, 'json')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-200 hover:bg-slate-800"
            >
              {copiedJson ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copiedJson ? 'Copied JSON' : 'Copy JSON'}
            </button>
          </div>
        </section>

        {/* Preview & Prompt */}
        <section className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="mb-2 text-sm font-semibold text-white">Generated `projects.json` Entry</h2>
            <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs text-emerald-300">
              {jsonPayload}
            </pre>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Copy-Paste Prompt for Clubs</h2>
              <button
                onClick={() => copyText(COMMUNITY_PROMPT, 'prompt')}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-950 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-slate-800"
              >
                {copiedPrompt ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copiedPrompt ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>
            <p className="mb-2 text-xs text-slate-400">
              Any college club or community can paste this into an AI agent to generate their own submission form:
            </p>
            <pre className="max-h-56 overflow-auto whitespace-pre-wrap rounded-lg border border-slate-800 bg-slate-950 p-3 text-[11px] text-slate-300">
              {COMMUNITY_PROMPT}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
