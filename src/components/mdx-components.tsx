import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { Callout } from 'fumadocs-ui/components/callout';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';
import { InstallBar } from '@/components/install-bar';
import { ArchitectureFlow } from '@/components/architecture-flow';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Card,
    Cards,
    Callout,
    Step,
    Steps,
    Tab,
    Tabs,
    InstallBar,
    ArchitectureFlow,
    ...components,
  };
}
