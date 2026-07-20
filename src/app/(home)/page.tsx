import Link from 'next/link';
import { ArrowRight, BarChart3, BookOpen, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'One visual language',
    description: 'Shared typography, spacing, navigation, and components.',
  },
  {
    icon: BarChart3,
    title: 'Built for analysis',
    description: 'Reusable metrics, charts, tables, methods, and findings.',
  },
  {
    icon: ShieldCheck,
    title: 'Reviewed publishing',
    description: 'Pull requests keep content and executable MDX accountable.',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20 lg:px-8">
      <div className="max-w-3xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-fd-card px-3 py-1 text-sm text-fd-muted-foreground">
          <BarChart3 className="size-4 text-[var(--team-accent)]" />
          Data Analytics
        </div>
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          Analysis people can understand, trust, and reuse.
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-fd-muted-foreground">
          A consistent home for reports, methods, decisions, and shared team knowledge—without every
          page becoming its own design experiment.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            Browse the knowledge base <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/docs/publishing-guide"
            className="inline-flex items-center gap-2 rounded-lg border bg-fd-card px-4 py-2.5 text-sm font-medium hover:bg-fd-accent"
          >
            Publishing guide
          </Link>
        </div>
      </div>

      <div className="mt-20 grid gap-4 border-t pt-8 md:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <section key={title} className="rounded-xl p-4">
            <Icon className="mb-3 size-5 text-[var(--team-accent)]" />
            <h2 className="font-medium">{title}</h2>
            <p className="mt-1 text-sm leading-6 text-fd-muted-foreground">{description}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
