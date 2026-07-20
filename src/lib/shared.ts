export const appName = process.env.NEXT_PUBLIC_SITE_NAME ?? 'Analytics Knowledge Base';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const [detectedUser, detectedRepo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');

export const gitConfig = {
  user: process.env.NEXT_PUBLIC_GITHUB_ORG || detectedUser || 'your-organisation',
  repo: process.env.NEXT_PUBLIC_GITHUB_REPO || detectedRepo || 'analytics-knowledge-base',
  branch: process.env.NEXT_PUBLIC_GITHUB_BRANCH ?? 'main',
};
