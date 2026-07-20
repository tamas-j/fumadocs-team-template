# Security

## Reporting

Replace this section with your organisation's approved private security-reporting channel before wider
adoption. Do not disclose suspected vulnerabilities in a public issue.

## Publishing rules

- The generated GitHub Pages site is a static client application. Anything included in `out` must be
  considered visible to every person who can access the site.
- Never commit secrets or inject them into variables prefixed with `NEXT_PUBLIC_`.
- Do not publish row-level personal, customer, employee, or commercially restricted data.
- Do not fetch protected systems directly from browser code.
- Treat MDX, raw HTML, React components, and GitHub Actions as executable code requiring review.
- Keep the lockfile committed and review automated dependency updates before merging.

## Access control

For internal documentation, configure GitHub Pages visibility through the organisation's GitHub
Enterprise settings. Repository visibility and Pages-site visibility must both be checked before
publishing confidential company material.
