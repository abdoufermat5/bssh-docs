import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { archivo } from '@/lib/display-font';
import { getRepoMeta, repoUrl } from '@/lib/github';
import { landingCopy } from '@/lib/landing-copy';
import type { Locale } from '@/lib/i18n';
import { InstallBar } from '@/components/install-bar';
import { WorkstationShowcase } from '@/components/workstation-showcase';
import { ArchitectureFlow } from '@/components/architecture-flow';
import { WebGPUBackdrop } from '@/components/webgpu-backdrop';
import { Reveal } from '@/components/reveal';

interface LandingProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LandingProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = (lang in landingCopy ? lang : 'en') as Locale;
  const copy = landingCopy[locale];

  return {
    title: {
      absolute: copy.metaTitle,
    },
    description: copy.metaDescription,
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        en: '/en/',
        fr: '/fr/',
        es: '/es/',
        'zh-CN': '/zh-cn/',
      },
    },
  };
}

export default async function LandingPage({ params }: LandingProps) {
  const { lang } = await params;
  const locale = (lang in landingCopy ? lang : 'en') as Locale;
  const copy = landingCopy[locale];
  const { version } = await getRepoMeta();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-lg focus:border focus:border-fd-border focus:bg-fd-secondary focus:px-3.5 focus:py-2 focus:text-sm focus:font-medium focus:text-fd-secondary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-fd-ring"
      >
        {copy.skipToContent}
      </a>
      <HomeLayout {...baseOptions(locale, version)}>
        <div
          id="main-content"
          tabIndex={-1}
          className={`${archivo.variable} relative overflow-x-clip focus:outline-none`}
        >
          {/* Live WebGPU / WebGL2 ambient shader field behind frosted glass */}
          <div className="bssh-hero-wash pointer-events-none absolute inset-x-0 top-0 h-[920px]" />
          <WebGPUBackdrop />
          <div
            aria-hidden="true"
            className="bssh-hero-aura pointer-events-none absolute top-[220px] left-1/2 h-[480px] w-[880px] -translate-x-1/2"
          />

          {/* Hero */}
          <section className="relative mx-auto max-w-5xl px-6 pt-20 pb-20 md:pt-28 md:pb-24">
            <div className="mx-auto max-w-2xl text-center">
              <div className="bssh-enter-lcp bssh-glass mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11.5px] tracking-wide text-fd-muted-foreground">
                <span className="size-1.5 animate-pulse rounded-full bg-[var(--color-bssh-sage)]" />
                <span>{copy.eyebrow}</span>
                <span className="opacity-35">/</span>
                <span className="text-fd-foreground">v{version}</span>
              </div>

              <h1 className="bssh-enter-lcp font-display text-4xl font-semibold tracking-tight text-fd-foreground sm:text-5xl md:text-[3.6rem] md:leading-[1.06] [text-wrap:balance]">
                {copy.title}
              </h1>

              <p className="bssh-enter-lcp mx-auto mt-6 max-w-xl text-[1.02rem] leading-[1.68] text-fd-muted-foreground">
                {copy.subtitle}
              </p>

              <div className="bssh-enter bssh-enter-delay-2 mt-9 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href={`/${locale}/docs/quick-start/`}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-fd-foreground px-5 text-sm font-medium text-fd-background transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background"
                >
                  <span>{copy.ctaPrimary}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/${locale}/docs/ai/setup-and-policies/`}
                  className="bssh-glass inline-flex h-10 items-center gap-2 rounded-lg px-5 text-sm font-medium text-fd-foreground hover:-translate-y-0.5 hover:bg-fd-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background"
                >
                  <span>{copy.ctaSecondary}</span>
                </Link>
              </div>
            </div>

            {/* Install command bar */}
            <div className="bssh-enter bssh-enter-delay-3 mt-14">
              <InstallBar locale={locale} />
            </div>

            {/* Workstation showcase */}
            <div className="bssh-enter bssh-enter-delay-4 mt-16">
              <WorkstationShowcase locale={locale} />
            </div>
          </section>

          {/* Open hairline metrics strip */}
          <section className="border-y border-[var(--color-bssh-hairline)]">
            <Reveal className="mx-auto grid max-w-5xl grid-cols-2 px-6 lg:grid-cols-4">
              {copy.metrics.map((m, idx) => (
                <div
                  key={m.value}
                  className={`border-[var(--color-bssh-hairline)] py-6 lg:border-t-0 lg:py-7 ${
                    idx % 2 === 0 ? 'pr-4 pl-0' : 'border-l pr-0 pl-4'
                  } ${idx >= 2 ? 'border-t' : ''} ${
                    idx > 0 ? 'lg:border-l' : ''
                  } lg:px-7 lg:first:pl-0 lg:last:pr-0`}
                >
                  <div className="font-mono text-[0.98rem] font-medium tracking-tight text-fd-foreground">
                    {m.value}
                  </div>
                  <div className="mt-1.5 text-[0.8125rem] leading-snug text-fd-muted-foreground">
                    {m.label}
                  </div>
                </div>
              ))}
            </Reveal>
          </section>

          {/* Core Pillars — Swiss hairline 2x2 grid */}
          <section className="mx-auto max-w-5xl px-6 py-24">
            <Reveal className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-fd-foreground sm:text-[1.9rem] sm:leading-[1.2]">
                {copy.pillarsTitle}
              </h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-fd-muted-foreground">
                {copy.pillarsSubtitle}
              </p>
            </Reveal>

            <Reveal
              delay={90}
              className="mt-12 grid grid-cols-1 border-t border-[var(--color-bssh-hairline)] md:grid-cols-2"
            >
              {copy.pillars.map((pillar, idx) => (
                <Link
                  key={pillar.title}
                  href={`/${locale}/docs/${pillar.href}`}
                  className={`bssh-pillar-row group relative flex flex-col justify-between border-b border-[var(--color-bssh-hairline)] py-8 last:border-b-0 hover:bg-fd-card/55 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fd-ring md:[&:nth-last-child(-n+2)]:border-b-0 ${
                    idx % 2 === 0 ? 'md:border-r md:pr-10' : 'md:pl-10'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[1.08rem] font-semibold tracking-tight text-fd-foreground">
                        {pillar.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[11px] text-fd-muted-foreground">
                        {pillar.badge}
                      </span>
                    </div>
                    <p className="mt-3 text-[0.9rem] leading-[1.65] text-fd-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-[var(--color-bssh-sage)]">
                    <span>{copy.ctaPrimary}</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </Reveal>
          </section>

          {/* AI Governance Highlight */}
          <section className="relative overflow-hidden border-t border-[var(--color-bssh-hairline)]">
            <div
              aria-hidden="true"
              className="bssh-section-glow pointer-events-none absolute inset-0"
            />
            <div className="relative mx-auto max-w-5xl px-6 py-24">
              <Reveal className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-bssh-sage)]">
                    bssh AI · MCP
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fd-foreground sm:text-[1.9rem] sm:leading-[1.2]">
                    {copy.aiHeading}
                  </h2>
                  <p className="mt-4 text-[0.94rem] leading-[1.68] text-fd-muted-foreground">
                    {copy.aiBody}
                  </p>
                  <Link
                    href={`/${locale}/docs/ai/overview/`}
                    className="mt-6 inline-flex min-h-10 items-center gap-1.5 rounded-md text-sm font-medium text-fd-foreground underline decoration-[var(--color-bssh-sage)]/50 underline-offset-4 transition-colors hover:text-[var(--color-bssh-sage)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
                  >
                    <span>{copy.aiCta}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="bssh-glass-dark overflow-hidden rounded-xl text-[#eaeef4] lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.025] px-4 py-2.5 font-mono text-[11px] text-[#96a2b2]">
                    <span>bssh ai explain</span>
                    <span>AST · Landlock</span>
                  </div>
                  <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.75]">
                    <code>
                      <span className="text-[#67A89E]">$</span> bssh ai install claude-code{'\n'}
                      <span className="text-[#67A89E]">$</span> bssh ai explain --host web-prod &quot;journalctl -u nginx -n 50&quot;{'\n'}
                      <span className="text-[#78D89B]">allow</span>
                      <span className="text-[#7f8a9b]">  every command is read-only{'\n\n'}</span>
                      <span className="text-[#67A89E]">$</span> bssh ai explain --host web-prod &quot;systemctl reload nginx&quot;{'\n'}
                      <span className="text-[#E5B84B]">ask</span>
                      <span className="text-[#7f8a9b]">    profile.operate — approval required</span>
                    </code>
                  </pre>
                </div>
              </Reveal>

              <Reveal delay={100} className="mt-14">
                <ArchitectureFlow variant="ai" locale={locale} headingLevel="h3" />
              </Reveal>
            </div>
          </section>

          {/* Security Architecture — open 3-column typographic layout */}
          <section className="border-t border-[var(--color-bssh-hairline)]">
            <Reveal className="mx-auto max-w-5xl px-6 py-24">
              <h2 className="max-w-xl text-2xl font-semibold tracking-tight text-fd-foreground sm:text-[1.9rem] sm:leading-[1.2]">
                {copy.securityHeading}
              </h2>
              <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
                {copy.securityItems.map((item) => (
                  <div
                    key={item.title}
                    className="border-t border-[var(--color-bssh-hairline)] pt-5"
                  >
                    <h3 className="text-[0.98rem] font-semibold tracking-tight text-fd-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[0.875rem] leading-[1.68] text-fd-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          {/* Footer */}
          <footer className="border-t border-[var(--color-bssh-hairline)]">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-9 text-xs text-fd-muted-foreground sm:flex-row">
              <span>{copy.footerNote}</span>
              <div className="flex items-center gap-3">
                <Link
                  href={`/${locale}/docs/installation/`}
                  className="inline-flex min-h-10 items-center rounded-md px-2 py-2 transition-colors hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
                >
                  {locale === 'fr'
                    ? 'Installation'
                    : locale === 'es'
                      ? 'Instalación'
                      : locale === 'zh-cn'
                        ? '安装'
                        : 'Install'}
                </Link>
                <Link
                  href={`/${locale}/docs/security/`}
                  className="inline-flex min-h-10 items-center rounded-md px-2 py-2 transition-colors hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
                >
                  {locale === 'fr'
                    ? 'Sécurité'
                    : locale === 'es'
                      ? 'Seguridad'
                      : locale === 'zh-cn'
                        ? '安全'
                        : 'Security'}
                </Link>
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-md px-2 py-2 transition-colors hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
                >
                  GitHub
                </a>
              </div>
            </div>
          </footer>
        </div>
      </HomeLayout>
    </>
  );
}
