import '@fontsource-variable/archivo';
import '@fontsource-variable/ibm-plex-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '@/lib/github';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Bayesian SSH — Native GPUI SSH Workstation, CLI & AI Governance',
    template: '%s · Bayesian SSH',
  },
  description:
    'Native Rust SSH session manager and GPU-accelerated Spatial Workstation with Bayesian search, cloud transports, policy-governed AI agents, post-quantum readiness, and E2E encrypted Teams.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
