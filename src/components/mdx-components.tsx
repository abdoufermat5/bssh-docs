import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { Callout } from 'fumadocs-ui/components/callout';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { InstallBar } from '@/components/install-bar';
import { ArchitectureFlow } from '@/components/architecture-flow';
import { WorkflowDiagram } from '@/components/workflow-diagram';
import type { Locale } from '@/lib/i18n';

export function getMDXComponents(
  components?: MDXComponents,
  locale: Locale = 'en',
): MDXComponents {
  return {
    ...defaultMdxComponents,
    Card,
    Cards,
    Callout,
    Step,
    Steps,
    Tab,
    Tabs,
    InstallBar: (props: ComponentProps<typeof InstallBar>) => (
      <InstallBar locale={locale} {...props} />
    ),
    ArchitectureFlow: (props: ComponentProps<typeof ArchitectureFlow>) => (
      <ArchitectureFlow locale={locale} headingLevel="h2" {...props} />
    ),
    WorkflowDiagram: (props: ComponentProps<typeof WorkflowDiagram>) => (
      <WorkflowDiagram locale={locale} {...props} />
    ),
    ...components,
  };
}
