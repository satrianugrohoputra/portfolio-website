export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Alex',
  title: 'Full-Stack & AI Engineer',
  bio: 'I build intelligent, full-stack applications that blend modern web engineering with machine learning. Passionate about creating tools that are both beautiful and genuinely useful.',
  githubUrl: `https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? 'octocat'}`,
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? 'octocat',
} as const
