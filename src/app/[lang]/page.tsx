import Link from 'next/link';
import { ArrowRight, ShieldCheck, Terminal } from 'lucide-react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { getRepoMeta, repoUrl } from '@/lib/github';
import { landingCopy } from '@/lib/landing-copy';
import type { Locale } from '@/lib/i18n';
import { InstallBar } from '@/components/install-bar';
import { WorkstationShowcase } from '@/components/workstation-showcase';
import { ArchitectureFlow } from '@/components/architecture-flow';

export default async function LandingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = (lang in landingCopy ? lang : 'en') as Locale;
  const copy = landingCopy[locale];
  const { version } = await getRepoMeta();

  return (
    <HomeLayout {...baseOptions(locale)}>
      <div className="relative overflow-hidden">
        {/* Subtle Aether Night ambient wash + hairline grid */}
        <div className="bssh-hero-wash pointer-events-none absolute inset-x-0 top-0 h-[640px]" />
        <div className="bssh-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[520px]" />

        {/* Hero */}
        <section className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 md:pt-24 md:pb-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card/85 px-3 py-1 font-mono text-xs text-fd-muted-foreground backdrop-blur">
              <span className="size-1.5 rounded-full bg-[var(--color-bssh-sage)]" />
              <span>{copy.eyebrow}</span>
              <span className="text-fd-border">·</span>
              <span className="text-fd-foreground">v{version}</span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-fd-foreground sm:text-5xl md:text-[3.5rem] md:leading-[1.08]">
              {copy.title}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
              {copy.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/${locale}/docs/quick-start/`}
                className="inline-flex items-center gap-2 rounded-lg bg-fd-foreground px-5 py-2.5 text-sm font-medium text-fd-background transition-opacity hover:opacity-90"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/docs/ai/setup-and-policies/`}
                className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
              >
                <Terminal className="size-4 text-[var(--color-bssh-sage)]" aria-hidden="true" />
                <span>{copy.ctaSecondary}</span>
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <InstallBar />
          </div>

          {/* Interactive GPUI Workstation Showcase */}
          <div className="mt-12">
            <WorkstationShowcase />
          </div>

          {/* Key Architectural Metrics */}
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 lg:grid-cols-4">
            {copy.metrics.map((m) => (
              <div
                key={m.value}
                className="rounded-xl border border-fd-border bg-fd-card/80 px-4 py-3.5"
              >
                <div className="font-mono text-base font-semibold text-fd-foreground">
                  {m.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-fd-muted-foreground">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Core Pillars */}
        <section className="mx-auto max-w-6xl border-t border-fd-border px-5 py-16">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
              {copy.pillarsTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
              {copy.pillarsSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {copy.pillars.map((pillar) => (
              <Link
                key={pillar.title}
                href={`/${locale}/docs/${pillar.href}`}
                className="group flex flex-col justify-between rounded-xl border border-fd-border bg-fd-card p-6 transition-colors hover:border-[var(--color-bssh-sage)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-fd-foreground">
                      {pillar.title}
                    </h3>
                    <span className="rounded-md border border-fd-border bg-fd-secondary px-2 py-0.5 font-mono text-[11px] text-fd-muted-foreground">
                      {pillar.badge}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-fd-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-bssh-sage)]">
                  <span>{copy.ctaPrimary}</span>
                  <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* AI Governance Highlight */}
        <section className="mx-auto max-w-6xl border-t border-fd-border px-5 py-16">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-secondary px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-bssh-sage)]">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                <span>bssh AI · MCP</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
                {copy.aiHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
                {copy.aiBody}
              </p>
              <Link
                href={`/${locale}/docs/ai/overview/`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-bssh-sage)] hover:underline"
              >
                <span>{copy.aiCta}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="overflow-hidden rounded-xl border border-fd-border bg-[#0A0C10] text-[#ECEFF4] lg:col-span-7">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#11151C] px-4 py-2 font-mono text-[11px] text-[#96A0B3]">
                <span>bssh ai explain</span>
                <span className="text-[#9ED4CB]">AST + Landlock</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                <code>
                  <span className="text-[#67A89E]">$</span> bssh ai install claude-code{'\n'}
                  <span className="text-[#67A89E]">$</span> bssh ai explain --host web-prod &quot;journalctl -u nginx -n 50&quot;{'\n'}
                  <span className="text-[#86EFAC]">decision: allow</span>
                  <span className="text-[#96A0B3]"> — analyzer: every command is read-only{'\n\n'}</span>
                  <span className="text-[#67A89E]">$</span> bssh ai explain --host web-prod &quot;systemctl reload nginx&quot;{'\n'}
                  <span className="text-[#FDE047]">decision: ask</span>
                  <span className="text-[#96A0B3]">   — profile.operate: mutation requires explicit approval</span>
                </code>
              </pre>
            </div>
          </div>

          <ArchitectureFlow variant="ai" />
        </section>

        {/* Security Architecture */}
        <section className="mx-auto max-w-6xl border-t border-fd-border px-5 py-16">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
            {copy.securityHeading}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {copy.securityItems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-fd-border bg-fd-card p-5"
              >
                <h3 className="font-display text-base font-semibold text-fd-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-fd-border bg-fd-card/40">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs text-fd-muted-foreground sm:flex-row">
            <span>{copy.footerNote}</span>
            <div className="flex items-center gap-4">
              <Link href={`/${locale}/docs/installation/`} className="hover:text-fd-foreground">
                Install
              </Link>
              <Link href={`/${locale}/docs/security/`} className="hover:text-fd-foreground">
                Security
              </Link>
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-fd-foreground"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </div>
    </HomeLayout>
  );
}
