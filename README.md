<div align="center">

# localhost for locals

**Built on `localhost` by local builders, open to the world.**  
An open, zero-backend directory of **MIT & Apache-2.0** hackathon and student projects across developer communities.

[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](./LICENSE)
[![By Nerds Room](https://img.shields.io/badge/By-Nerds%20Room-0F172A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.nerdsroom.org)
[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FNerds-Room%2Flocalhost-for-locals)

</div>

---

## How It Works (Zero Database, \$0 Cost)

1. **One Folder Per Community:** Every participating club or community gets `communities/<community-slug>/` (`community.json` + `projects.json`) - zero merge conflicts.
2. **All Projects at a Glance + Dedicated Community Embeds:**
   - Main Directory (`/`): Browse every project across all communities, filtered by category, stack, or *Needs Contributors*.
   - Community Embed (`/embed?community=<slug>`): Any community can embed *only* its own projects onto its own website with 1 `<iframe>` line.
3. **Strict Moderation & License Gate:**
   - Only **public** repos with **MIT / Apache-2.0 / BSD-3-Clause** licenses are accepted.
   - `blocklist.json` + `.github/workflows/validate-directory.yml` automatically block invalid or harmful entries.
   - Builders retain **100% IP ownership** of their projects.

## For Communities: Add Your Projects in 1 Minute

1. Copy the AI agent prompt from [`prompts/community-agent-prompt.md`](./prompts/community-agent-prompt.md) (or use `/submit` on the web app).
2. Open a Pull Request adding `communities/<your-slug>/community.json` and `communities/<your-slug>/projects.json`.
3. Once merged, embed your showcase anywhere:
```html
<iframe src="https://localhost.nerdsroom.org/embed?community=YOUR-SLUG" width="100%" height="650" frameborder="0"></iframe>
```

## Run Locally

```bash
git clone https://github.com/Nerds-Room/localhost-for-locals.git
cd localhost-for-locals
npm install
npm run dev
```
