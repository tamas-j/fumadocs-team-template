import type { ReactNode } from 'react';

export function MetricGrid({ children }: { children: ReactNode }) {
  return <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{children}</div>;
}

export function Metric({
  label,
  value,
  detail,
  trend,
}: {
  label: string;
  value: string;
  detail?: string;
  trend?: 'up' | 'down' | 'neutral';
}) {
  const trendStyle = {
    up: 'text-emerald-700 dark:text-emerald-400',
    down: 'text-rose-700 dark:text-rose-400',
    neutral: 'text-fd-muted-foreground',
  }[trend ?? 'neutral'];

  return (
    <div className="rounded-xl border bg-fd-card p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-fd-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-fd-foreground">{value}</p>
      {detail ? <p className={`mt-1 text-sm ${trendStyle}`}>{detail}</p> : null}
    </div>
  );
}

export type BarDatum = {
  label: string;
  value: number;
  displayValue?: string;
};

export function BarChart({
  data,
  caption,
  max,
}: {
  data: BarDatum[];
  caption?: string;
  max?: number;
}) {
  const scale = max ?? Math.max(...data.map((item) => item.value), 1);

  return (
    <figure className="not-prose my-6 rounded-xl border bg-fd-card p-5 shadow-sm">
      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.label} className="grid grid-cols-[7rem_1fr_3.5rem] items-center gap-3 text-sm">
            <span className="truncate text-fd-muted-foreground">{item.label}</span>
            <div className="h-2.5 overflow-hidden rounded-full bg-fd-muted">
              <div
                className="h-full rounded-full bg-[var(--team-accent)]"
                style={{ width: `${Math.min((item.value / scale) * 100, 100)}%` }}
              />
            </div>
            <span className="text-right font-medium tabular-nums text-fd-foreground">
              {item.displayValue ?? item.value}
            </span>
          </div>
        ))}
      </div>
      {caption ? <figcaption className="mt-5 text-xs text-fd-muted-foreground">{caption}</figcaption> : null}
    </figure>
  );
}

export function ReportNote({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose my-6 border-l-2 border-[var(--team-accent)] bg-[var(--team-accent-soft)] px-4 py-3 text-sm leading-6 text-fd-foreground">
      {children}
    </aside>
  );
}
