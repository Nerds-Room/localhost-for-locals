# Copy-Paste AI Agent Prompt for Communities

Share this prompt with any developer community, college club, or hackathon organizer. They can paste it into any AI coding agent to generate a submission form and valid `projects.json` for `Nerds-Room/localhost-for-locals`.

```text
Build a clean, single-page Project Submission Form for our community "<COMMUNITY_NAME>" (slug: "<community-slug>").

Requirements:
1. Collect these fields from builders:
   - Project Name (text, required)
   - One-line Tagline (max 140 chars, required)
   - Public GitHub Repo URL (must start with https://github.com/, required)
   - Live Demo URL (optional)
   - Category (select: AI, Public Welfare, Web, Mobile, DevTools, Data)
   - Tech Stack (comma-separated tags, e.g. Next.js, Python, Flutter)
   - Open-Source License (select: MIT, Apache-2.0, BSD-3-Clause — required)
   - Hackathon / Event Name (optional)
   - Team / Builder GitHub Handles (comma-separated)
   - Looking for Contributors? (Yes / No)
   - Consent checkbox: "Our repo is public under MIT/Apache-2.0 and we consent to listing it in localhost-for-locals."

2. On submit (no backend required):
   - Generate a valid JSON object matching:
     {
       "name": "...",
       "tagline": "...",
       "repoUrl": "...",
       "demoUrl": "...",
       "category": "...",
       "stack": ["..."],
       "license": "MIT",
       "hackathon": "...",
       "team": ["..."],
       "needsContributors": true
     }
   - Provide two buttons:
     a) "Copy JSON" (for communities/<community-slug>/projects.json PR)
     b) "Submit to Open Directory" -> opens a pre-filled GitHub Issue URL:
        https://github.com/Nerds-Room/localhost-for-locals/issues/new?title=[Project]+<ProjectName>&body=<URL-encoded JSON>

3. Keep it responsive, dark-mode friendly, and zero-database.
```
