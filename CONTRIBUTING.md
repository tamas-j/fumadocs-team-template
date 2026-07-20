# Contributing

This repository treats documentation as a reviewed product rather than a collection of standalone HTML
pages.

## Local workflow

1. Install Node.js 24 and pnpm 10.
2. Run `pnpm install`.
3. Run `pnpm dev` and open <http://localhost:3000>.
4. Add or edit content in `content/docs`.
5. Before opening a pull request, run:

   ```bash
   pnpm lint
   pnpm types:check
   pnpm build
   ```

## Pull-request checklist

- The executive finding is visible before the detailed method.
- Measures have a population, denominator, and time period where relevant.
- Limitations distinguish evidence from inference.
- Images have appropriate alternative text.
- Charts do not rely on colour alone and expose exact values where practical.
- No credentials, row-level confidential data, or unapproved third-party scripts are present.
- The page uses existing components rather than introducing page-specific visual styling.

## Changing the visual system

Do not add arbitrary inline CSS, fonts, colour palettes, or chart libraries in a content pull request.
Propose reusable design-system changes separately and demonstrate why an existing component is
insufficient.

MDX can execute code during the build and in the reader's browser. Review MDX imports, custom components,
raw HTML, and dependency changes as carefully as application code.
