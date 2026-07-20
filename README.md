# Analytics Knowledge Base

A clone-ready Fumadocs starter for publishing consistent analytics documentation to GitHub Pages.

It provides:

- Fumadocs navigation, typography, search, dark mode, and responsive layouts.
- A fully static Next.js export—no application server required.
- Automatic GitHub Pages deployment on merges to `main`.
- Reusable analytics components for metrics, comparisons, and decision notes.
- Example content, contribution guidance, and a baseline security policy.
- Automatic support for project Pages paths such as `organisation.github.io/repository/`.

## Create your repository

Clone or copy this repository, then replace its remote:

```bash
git clone <this-repository-url> analytics-knowledge-base
cd analytics-knowledge-base
git remote set-url origin <your-new-repository-url>
pnpm install
pnpm dev
```

Open <http://localhost:3000>. The content lives in `content/docs`.

Alternatively, mark the GitHub repository as a **template repository** and use **Use this template** to
create future copies without preserving commit history.

## Configure GitHub Pages

1. Push the repository to GitHub with `main` as the default branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Merge or push to `main`, or manually run **Deploy documentation to GitHub Pages**.
5. For internal material, confirm the Pages visibility setting with your GitHub Enterprise administrator.

The workflow reads the actual Pages base path, builds the static site into `out`, and deploys that folder.
No repository-name editing is required.

## Customise the identity

The default name is `Analytics Knowledge Base`. Override it during builds with:

```text
NEXT_PUBLIC_SITE_NAME
NEXT_PUBLIC_GITHUB_ORG
NEXT_PUBLIC_GITHUB_REPO
NEXT_PUBLIC_GITHUB_BRANCH
```

GitHub Actions detects the organisation and repository automatically. For a permanent custom name,
editing `src/lib/shared.ts` is simpler.

## Add content

Create `.mdx` files under `content/docs`:

```mdx
---
title: Analysis title
description: One sentence explaining why it matters.
---

## Executive finding

Lead with the answer.

<MetricGrid>
  <Metric label="Customers" value="12,430" detail="Previous 30 days" />
  <Metric label="Completion" value="84%" detail="Up 3 points" trend="up" />
</MetricGrid>
```

The included knowledge base contains a complete publishing guide, style guide, and example report.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the local authoring server. |
| `pnpm lint` | Check source quality. |
| `pnpm types:check` | Generate MDX types and run TypeScript checks. |
| `pnpm audit` | Fail on known high or critical production-dependency vulnerabilities. |
| `pnpm build` | Create the production static export in `out`. |
| `pnpm preview` | Serve the exported `out` folder locally. |

## Static-hosting boundaries

Browser-side interaction, local search, tabs, charts, and filters work. Server Actions, private API keys,
runtime database queries, custom authentication, and server-backed AI chat do not. Use an approved external
service when one of those capabilities is genuinely required.

## Governance

Read [CONTRIBUTING.md](CONTRIBUTING.md) before inviting the wider team. The consistency benefit depends on
contributors using the shared components instead of importing arbitrary HTML and page-specific styling.

This project uses Fumadocs under the MIT licence. Your organisation remains responsible for open-source
approval, dependency scanning, content classification, and GitHub Pages access controls.
