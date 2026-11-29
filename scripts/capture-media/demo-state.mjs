import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(here, "../../..");
export const DESKTOP_DIR = path.join(REPO_ROOT, "bayesian-ssh/desktop");
export const DOCS_DIR = path.join(REPO_ROOT, "bssh-docs");
export const SCREENSHOTS_DIR = path.join(DOCS_DIR, "src/assets/screenshots");
export const DEMO_DIR = path.join(DOCS_DIR, "public/demo");

const MOCK_DIR = path.join(DESKTOP_DIR, "e2e/fixtures/tauri-mock");
const MOCK_PARTS = [
  "state.js",
  "snippets-upload.js",
  "handlers-connections.js",
  "handlers-terminal-sftp.js",
  "handlers-ai-workspaces.js",
  "runtime.js",
];

const BASE_MOCK_SOURCE = [
  "(() => {",
  ...MOCK_PARTS.map((file) => fs.readFileSync(path.join(MOCK_DIR, file), "utf8")),
  "})();",
].join("\n");

// Fixed reference timestamp for deterministic, realistic relative times
const NOW = Date.now();
const iso = (minutesAgo) => new Date(NOW - minutesAgo * 60_000).toISOString();

export const DEMO_RUN_ID = "run-9a4e7c12-0000-4000-8000-000000000001";
export const PAST_RUN_1 = "run-4c81f2b0-0000-4000-8000-000000000002";
export const PAST_RUN_2 = "run-7e19a3d5-0000-4000-8000-000000000003";

export const ADMIN_FP = "SHA256:anaAdminFingerprint8P2kL9mN4qR6vW1xZ3bC5dF";
export const PENDING_FP = "SHA256:samDeviceFingerprint7K9mP2qR4vW8xY1zN3cB5fH";
export const MEMBER_FP = "SHA256:devLaptopFingerprint3H5jM8nP1rT4wX7yA2eG9kL";

export function createDemoData() {
  const connections = [
    {
      id: "conn-web-prod",
      name: "web-prod",
      host: "10.0.4.12",
      user: "deploy",
      port: 22,
      tags: ["prod", "web"],
      use_kerberos: false,
      bastion: "ssm://eu-west-1?profile=prod",
      bastion_user: undefined,
      key_path: "~/.ssh/id_ed25519",
      created_at: iso(60 * 24 * 60),
      last_used: iso(4),
    },
    {
      id: "conn-db-prod",
      name: "db-prod",
      host: "db-prod.example.com",
      user: "postgres",
      port: 22,
      tags: ["prod", "db"],
      use_kerberos: true,
      bastion: "bastion.example.com",
      bastion_user: "jump",
      key_path: "~/.ssh/id_ed25519",
      created_at: iso(60 * 24 * 58),
      last_used: iso(19),
    },
    {
      id: "conn-api-eu",
      name: "api-eu",
      host: "api-eu.example.com",
      user: "deploy",
      port: 22,
      tags: ["prod", "api"],
      use_kerberos: false,
      bastion: "iap://acme-prod/europe-west1-b",
      bastion_user: undefined,
      key_path: "~/.ssh/id_ed25519",
      created_at: iso(60 * 24 * 45),
      last_used: iso(35),
    },
    {
      id: "conn-staging-web",
      name: "staging-web",
      host: "staging.example.com",
      user: "ubuntu",
      port: 2222,
      tags: ["staging", "web"],
      use_kerberos: false,
      bastion: undefined,
      bastion_user: undefined,
      key_path: "~/.ssh/id_ed25519_staging",
      created_at: iso(60 * 24 * 40),
      last_used: iso(95),
    },
    {
      id: "conn-k8s-node-1",
      name: "k8s-node-1",
      host: "10.0.8.21",
      user: "ops",
      port: 22,
      tags: ["prod", "k8s"],
      use_kerberos: false,
      bastion: "bastion.example.com",
      bastion_user: "jump",
      key_path: "~/.ssh/id_ed25519",
      created_at: iso(60 * 24 * 32),
      last_used: iso(60 * 5),
    },
    {
      id: "conn-edge-cf",
      name: "edge-cf",
      host: "edge.example.com",
      user: "ops",
      port: 22,
      tags: ["prod", "edge"],
      use_kerberos: false,
      bastion: "cloudflared://",
      bastion_user: undefined,
      key_path: "~/.ssh/id_ed25519",
      created_at: iso(60 * 24 * 20),
      last_used: iso(60 * 14),
    },
    {
      id: "conn-az-analytics",
      name: "az-analytics",
      host: "10.2.4.18",
      user: "analyst",
      port: 22,
      tags: ["prod", "data"],
      use_kerberos: false,
      bastion: "az-bastion://prod-rg/eu-bastion",
      bastion_user: undefined,
      key_path: undefined,
      created_at: iso(60 * 24 * 12),
      last_used: iso(60 * 30),
    },
    {
      id: "conn-ci-runner",
      name: "ci-runner",
      host: "ci.example.com",
      user: "ci",
      port: 22,
      tags: ["ci"],
      use_kerberos: false,
      bastion: undefined,
      bastion_user: undefined,
      key_path: "~/.ssh/id_ed25519_ci",
      created_at: iso(60 * 24 * 10),
      last_used: iso(60 * 48),
    },
  ];

  const tunnels = [
    {
      id: "tun-pg-prod",
      name: "pg-prod",
      connection_id: "conn-db-prod",
      kind: "local",
      bind_host: "127.0.0.1",
      bind_port: 15432,
      remote_host: "127.0.0.1",
      remote_port: 5432,
      auto_reconnect: true,
      description: "Primary Postgres read/write pool",
      created_at: iso(60 * 24 * 10),
      updated_at: iso(60 * 24 * 2),
    },
    {
      id: "tun-redis-tunnel",
      name: "redis-tunnel",
      connection_id: "conn-api-eu",
      kind: "local",
      bind_host: "127.0.0.1",
      bind_port: 16379,
      remote_host: "127.0.0.1",
      remote_port: 6379,
      auto_reconnect: true,
      description: "EU-West Redis cache",
      created_at: iso(60 * 24 * 8),
      updated_at: iso(60 * 24 * 1),
    },
    {
      id: "tun-socks-bastion",
      name: "socks-bastion",
      connection_id: "conn-web-prod",
      kind: "dynamic",
      bind_host: "127.0.0.1",
      bind_port: 1080,
      remote_host: null,
      remote_port: null,
      auto_reconnect: true,
      description: "SOCKS5 proxy through production VPC",
      created_at: iso(60 * 24 * 6),
      updated_at: iso(60 * 24 * 1),
    },
  ];

  const snippets = [
    {
      id: "snip-tail-logs",
      name: "tail-logs",
      description: "Inspect recent journald logs for a systemd unit",
      body: "journalctl -u {{service}} -n {{lines}} --no-pager",
      params: [
        {
          name: "service",
          description: "Systemd unit name",
          default: "nginx",
          required: true,
          choices: [],
          raw: false,
        },
        {
          name: "lines",
          description: "Line count",
          default: "100",
          required: true,
          choices: ["50", "100", "500"],
          raw: false,
        },
      ],
      tags: ["logs", "systemd"],
      risk: "readonly",
      usage_count: 14,
      last_used: iso(18),
      created_at: iso(60 * 24 * 25),
      updated_at: iso(60 * 24 * 3),
    },
    {
      id: "snip-disk-usage",
      name: "disk-usage",
      description: "Check free space and largest directories on a mount",
      body: "df -h {{mount}} && du -sh {{mount}}/* 2>/dev/null | sort -hr | head -n 10",
      params: [
        {
          name: "mount",
          description: "Mount point or directory",
          default: "/var/log",
          required: true,
          choices: ["/var/log", "/srv/app", "/"],
          raw: false,
        },
      ],
      tags: ["storage", "diagnostics"],
      risk: "readonly",
      usage_count: 9,
      last_used: iso(85),
      created_at: iso(60 * 24 * 20),
      updated_at: iso(60 * 24 * 4),
    },
    {
      id: "snip-restart-svc",
      name: "restart-svc",
      description: "Reload or restart a systemd service with config check",
      body: "sudo systemctl {{action}} {{service}}",
      params: [
        {
          name: "action",
          description: "Unit action",
          default: "reload",
          required: true,
          choices: ["status", "reload", "restart"],
          raw: false,
        },
        {
          name: "service",
          description: "Service name",
          default: "nginx",
          required: true,
          choices: [],
          raw: false,
        },
      ],
      tags: ["systemd", "ops"],
      risk: "mutating",
      usage_count: 4,
      last_used: iso(60 * 6),
      created_at: iso(60 * 24 * 15),
      updated_at: iso(60 * 24 * 2),
    },
  ];

  const workspaces = [
    {
      id: "ws-incident",
      name: "Incident response",
      description: "Production web + primary database split",
      layout_json: JSON.stringify({
        version: 1,
        tabs: [
          { slot: "t0", connection_id: "conn-web-prod", connection_name: "web-prod", group_index: 0 },
          { slot: "t1", connection_id: "conn-db-prod", connection_name: "db-prod", group_index: 1 },
          { slot: "t2", connection_id: "conn-api-eu", connection_name: "api-eu", group_index: 0 },
        ],
        groups: [
          { name: "Production", color: "red", collapsed: false, connection_ids: ["conn-web-prod", "conn-api-eu"] },
          { name: "Databases", color: "blue", collapsed: false, connection_ids: ["conn-db-prod"] },
        ],
        splits: [
          {
            kind: "split",
            direction: "row",
            ratio: 0.52,
            first: { kind: "slot", slot: "t0" },
            second: { kind: "slot", slot: "t1" },
          },
        ],
        active_slot: "t0",
      }),
      created_at: iso(60 * 24 * 7),
      updated_at: iso(60 * 3),
    },
    {
      id: "ws-eu-deploy",
      name: "EU-West deploy",
      description: "EU API + staging validation pair",
      layout_json: JSON.stringify({
        version: 1,
        tabs: [
          { slot: "t0", connection_id: "conn-api-eu", connection_name: "api-eu", group_index: null },
          { slot: "t1", connection_id: "conn-staging-web", connection_name: "staging-web", group_index: null },
        ],
        groups: [],
        splits: [
          {
            kind: "split",
            direction: "row",
            ratio: 0.5,
            first: { kind: "slot", slot: "t0" },
            second: { kind: "slot", slot: "t1" },
          },
        ],
        active_slot: "t0",
      }),
      created_at: iso(60 * 24 * 4),
      updated_at: iso(60 * 12),
    },
  ];

  const sshKeys = [
    {
      name: "id_ed25519",
      key_type: "ED25519",
      fingerprint: "SHA256:9xK4mN7pQ2rT5vW8yB1dF3hJ6kL0sZ",
      comment: "ana@example.com",
      public_key: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDemoProdEd25519KeyMaterial0001 ana@example.com",
      public_key_path: "/home/ana/.ssh/id_ed25519.pub",
      private_key_path: "/home/ana/.ssh/id_ed25519",
      private_key_permission: "0600 (SECURE)",
      is_secure: true,
      cert_status: {
        cert_path: "/home/ana/.ssh/id_ed25519-cert.pub",
        key_id: "ana@example.com",
        principals: ["deploy", "ops"],
        valid_after: Math.floor(NOW / 1000) - 3600,
        valid_before: Math.floor(NOW / 1000) + 8100,
        valid: true,
        expired: false,
        expiring_soon: false,
        seconds_remaining: 8100,
        summary: "cert valid (2h 15m left, principals: deploy,ops)",
      },
    },
    {
      name: "id_ed25519_staging",
      key_type: "ED25519",
      fingerprint: "SHA256:4cV7bN9mK2jH5gF8dS1aP3oI6uY0tR",
      comment: "ana-staging@example.com",
      public_key: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDemoStgEd25519KeyMaterial0002 ana-staging@example.com",
      public_key_path: "/home/ana/.ssh/id_ed25519_staging.pub",
      private_key_path: "/home/ana/.ssh/id_ed25519_staging",
      private_key_permission: "0600 (SECURE)",
      is_secure: true,
      cert_status: {
        cert_path: "/home/ana/.ssh/id_ed25519_staging-cert.pub",
        key_id: "staging-deploy@example.com",
        principals: ["ubuntu"],
        valid_after: Math.floor(NOW / 1000) - 27000,
        valid_before: Math.floor(NOW / 1000) + 840,
        valid: true,
        expired: false,
        expiring_soon: true,
        seconds_remaining: 840,
        summary: "cert valid (14m left, principals: ubuntu)",
      },
    },
    {
      name: "id_ed25519_ci",
      key_type: "ED25519",
      fingerprint: "SHA256:2wE5rT8yU1iO4pA7sD0fG3hJ6kL9mN",
      comment: "ci@example.com",
      public_key: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDemoCiEd25519KeyMaterial0003 ci@example.com",
      public_key_path: "/home/ana/.ssh/id_ed25519_ci.pub",
      private_key_path: "/home/ana/.ssh/id_ed25519_ci",
      private_key_permission: "0600 (SECURE)",
      is_secure: true,
      cert_status: null,
    },
  ];

  const PATCH = [
    "--- a/etc/nginx/conf.d/app.conf",
    "+++ b/etc/nginx/conf.d/app.conf",
    "@@ -4,4 +4,4 @@",
    " upstream app_backend {",
    "-    server 127.0.0.1:8080;",
    "+    server 127.0.0.1:8081;",
    "     keepalive 32;",
  ].join("\n");

  const pendingPlan = {
    request_id: "req-plan-901",
    run_id: DEMO_RUN_ID,
    client: "Claude Code 2.1",
    tier: "out-of-band",
    created_at: iso(1),
    expires_at: new Date(NOW + 4 * 60_000).toISOString(),
    subject: {
      kind: "plan",
      plan_hash: "8f3c2e19a4b7d601e5f8c3a291b4d708",
      plan: {
        change_id: "chg-8f3c",
        run_id: DEMO_RUN_ID,
        title: "Point nginx upstream to port 8081 on web-prod",
        reason: "app service moved to 8081 after release v4.12; nginx still proxies 8080 (502)",
        steps: [
          {
            id: "step-1",
            host: "web-prod",
            action: { edit_file: { path: "/etc/nginx/conf.d/app.conf", patch: PATCH } },
          },
          {
            id: "step-2",
            host: "web-prod",
            action: { run: { command: "nginx -t" } },
          },
          {
            id: "step-3",
            host: "web-prod",
            action: { service: { unit: "nginx", action: "reload" } },
          },
        ],
        verify: [
          {
            id: "verify-1",
            host: "web-prod",
            action: { run: { command: "curl -fsS http://127.0.0.1/healthz" } },
          },
        ],
        rollback: [
          {
            id: "rollback-1",
            host: "web-prod",
            action: { undo: { step: "step-1" } },
          },
        ],
      },
      analyses: [
        { commands: [], tags: ["write"], unknown_reason: null },
        { commands: [], tags: ["read"], unknown_reason: null },
        { commands: [], tags: ["service-change"], unknown_reason: null },
        { commands: [], tags: ["network"], unknown_reason: null },
        null,
      ],
    },
  };

  const liveRun = {
    run_id: DEMO_RUN_ID,
    client: "Claude Code 2.1",
    policy: "operate",
    started_at: iso(6),
    on_behalf_of: "ana@example.com",
    calls: 5,
    denied: 1,
    pending: [pendingPlan],
    grants: [],
    connected: true,
    ended: null,
    paused: false,
  };

  const liveEvents = [
    {
      seq: 1,
      at: iso(6),
      event: {
        event: "call",
        call: {
          run_id: DEMO_RUN_ID,
          call_id: "c-1",
          tool: "observe",
          host: "web-prod",
          command: null,
          path: null,
          args: { checks: ["uptime", "memory", "services"] },
        },
        decision: { decision: "allow", reason: "structured read-only probe" },
      },
    },
    {
      seq: 2,
      at: iso(5),
      event: {
        event: "result",
        run_id: DEMO_RUN_ID,
        call_id: "c-1",
        exit_code: 0,
        output_sha256: "9b41e2",
        redactions: [],
      },
    },
    {
      seq: 3,
      at: iso(4),
      event: {
        event: "call",
        call: {
          run_id: DEMO_RUN_ID,
          call_id: "c-2",
          tool: "search_logs",
          host: "web-prod",
          command: "journalctl -u nginx --since '15 min ago' -p err",
          path: null,
          args: { unit: "nginx", pattern: "502|Connection refused" },
        },
        decision: { decision: "allow", reason: "read-only log query inside landlock jail" },
      },
    },
    {
      seq: 4,
      at: iso(4),
      event: {
        event: "result",
        run_id: DEMO_RUN_ID,
        call_id: "c-2",
        exit_code: 0,
        output_sha256: "d42a7c",
        redactions: [{ kind: "bearer-token", count: 1 }],
      },
    },
    {
      seq: 5,
      at: iso(3),
      event: {
        event: "call",
        call: {
          run_id: DEMO_RUN_ID,
          call_id: "c-3",
          tool: "read_file",
          host: "web-prod",
          command: null,
          path: "/etc/nginx/conf.d/app.conf",
          args: {},
        },
        decision: { decision: "allow", reason: "matches read_paths /etc/**" },
      },
    },
    {
      seq: 6,
      at: iso(2),
      event: {
        event: "call",
        call: {
          run_id: DEMO_RUN_ID,
          call_id: "c-4",
          tool: "run",
          host: "db-prod",
          command: "cat /etc/shadow",
          path: null,
          args: {},
        },
        decision: { decision: "deny", reason: "path matches deny_paths /etc/shadow" },
      },
    },
  ];

  const sampleHandoff = {
    id: "handoff-web-prod-1",
    run_id: DEMO_RUN_ID,
    agent: "Claude Code 2.1",
    host: "web-prod",
    cwd: "/var/log/nginx",
    summary: "Upstream port updated to 8081 and nginx reloaded. Watch live error rate for 60s before closing the incident.",
    suggested_command: "tail -f /var/log/nginx/error.log",
    created_at: iso(1),
  };

  const aiReportsList = [
    {
      run_id: PAST_RUN_1,
      client: "Claude Code 2.1",
      on_behalf_of: "ana@example.com",
      hosts: ["web-prod", "api-eu"],
      approvals: 1,
      policy: "operate",
      started: iso(95),
      ended: iso(84),
      end_reason: "completed",
      calls: 7,
      denials: 1,
      changes: 1,
    },
    {
      run_id: PAST_RUN_2,
      client: "Cursor",
      on_behalf_of: "ana@example.com",
      hosts: ["staging-web"],
      approvals: 0,
      policy: "observe",
      started: iso(60 * 5),
      ended: iso(60 * 5 - 8),
      end_reason: "completed",
      calls: 4,
      denials: 0,
      changes: 0,
    },
  ];

  const aiReportsById = {
    [PAST_RUN_1]: {
      run_id: PAST_RUN_1,
      client: "Claude Code 2.1",
      on_behalf_of: "ana@example.com",
      policy: "operate",
      policy_hash: "c91a4e07f2",
      started: iso(95),
      ended: iso(84),
      end_reason: "completed",
      hosts: ["web-prod", "api-eu"],
      calls: [
        {
          seq: 1,
          ts: iso(94),
          call_id: "c-101",
          tool: "observe",
          host: "web-prod",
          command: null,
          path: null,
          decision: "allow",
          reason: "read-only probe",
          exit_code: 0,
          output_sha256: "7a1f9c2e",
          redactions: [],
        },
        {
          seq: 2,
          ts: iso(93),
          call_id: "c-102",
          tool: "search_logs",
          host: "web-prod",
          command: "journalctl -u nginx -n 100 --no-pager",
          path: null,
          decision: "allow",
          reason: "read-only log query",
          exit_code: 0,
          output_sha256: "3d8b41e0",
          redactions: [{ kind: "bearer-token", count: 2 }],
        },
        {
          seq: 3,
          ts: iso(91),
          call_id: "c-103",
          tool: "open_tunnel",
          host: "api-eu",
          command: "127.0.0.1:41922 -> 127.0.0.1:9090",
          path: null,
          decision: "allow",
          reason: "allow_tunnels enabled (loopback only)",
          exit_code: 0,
          output_sha256: "b20c66a4",
          redactions: [],
        },
        {
          seq: 4,
          ts: iso(89),
          call_id: "c-104",
          tool: "run",
          host: "web-prod",
          command: "cat /etc/shadow",
          path: null,
          decision: "deny",
          reason: "path matches deny_paths",
          exit_code: null,
          output_sha256: null,
          redactions: [],
        },
      ],
      approvals: [
        {
          seq: 5,
          ts: iso(87),
          request_id: "req-410",
          outcome: "approved",
          by: "ana@example.com",
          channel: "desktop",
          reason: "verified upstream port in release notes",
        },
      ],
      changes: [
        {
          seq: 6,
          ts: iso(86),
          change_id: "chg-4c81f2b0",
          plan_hash: "8f3c2e19",
          applied: true,
          undo_point: "backup-web-prod-20261129",
          title: "Point nginx upstream to port 8081 on web-prod",
          reason: "release v4.12 switched backend listener to 8081",
          approved_by: "ana@example.com",
          undone: false,
          steps: [
            {
              phase: "step",
              id: "step-1",
              host: "web-prod",
              action: "edit /etc/nginx/conf.d/app.conf",
              ok: true,
              exit_code: 0,
              error: null,
              output: "backed up original to /var/lib/bssh-agent/backups/app.conf.orig",
            },
            {
              phase: "step",
              id: "step-2",
              host: "web-prod",
              action: "nginx -t",
              ok: true,
              exit_code: 0,
              error: null,
              output: "nginx: configuration file /etc/nginx/nginx.conf test is successful",
            },
            {
              phase: "step",
              id: "step-3",
              host: "web-prod",
              action: "systemctl reload nginx",
              ok: true,
              exit_code: 0,
              error: null,
              output: null,
            },
            {
              phase: "verify",
              id: "verify-1",
              host: "web-prod",
              action: "curl -fsS http://127.0.0.1/healthz",
              ok: true,
              exit_code: 0,
              error: null,
              output: "{\"status\":\"ok\",\"version\":\"4.12.0\"}",
            },
          ],
        },
      ],
      denials: ["run cat /etc/shadow: path matches deny_paths"],
      redactions: [{ kind: "bearer-token", count: 2 }],
      circuit_breaker: [],
      recordings: ["ai-run-4c81f2b0-c-102.cast"],
    },
    [PAST_RUN_2]: {
      run_id: PAST_RUN_2,
      client: "Cursor",
      on_behalf_of: "ana@example.com",
      policy: "observe",
      policy_hash: "a10f9d4c21",
      started: iso(60 * 5),
      ended: iso(60 * 5 - 8),
      end_reason: "completed",
      hosts: ["staging-web"],
      calls: [
        {
          seq: 1,
          ts: iso(60 * 5 - 1),
          call_id: "c-201",
          tool: "observe",
          host: "staging-web",
          command: null,
          path: null,
          decision: "allow",
          reason: "read-only probe",
          exit_code: 0,
          output_sha256: "e19a0c31",
          redactions: [],
        },
      ],
      approvals: [],
      changes: [],
      denials: [],
      redactions: [],
      circuit_breaker: [],
      recordings: [],
    },
  };

  const aiSettings = {
    policies: {
      operate: {
        profile: "operate",
        scope: { tags: ["prod", "staging"], hosts: ["web-prod", "api-eu"] },
        approval: {
          default: "out-of-band",
          in_client: ["staging"],
          two_person: ["db"],
          two_person_hosts: ["db-prod"],
        },
        read_paths: ["/var/log/**", "/etc/nginx/**", "/srv/app/**"],
        write_paths: ["/etc/nginx/conf.d/**"],
        deny_paths: ["/etc/shadow", "**/*.key", "**/.env"],
        deny: ["rm -rf /", "mkfs *", "dd if=*"],
        budgets: {
          calls_per_min: 30,
          changes_per_run: 10,
          run_ttl: "2h",
          max_denials_per_min: 5,
        },
        redact: { vault_secrets: true, patterns: "default" },
        allow_tunnels: true,
      },
      observe: {
        profile: "observe",
        scope: { tags: ["*"], hosts: [] },
        approval: {
          default: "out-of-band",
          in_client: [],
          two_person: [],
          two_person_hosts: [],
        },
        read_paths: ["/var/log/**", "/etc/**", "/srv/**"],
        write_paths: [],
        deny_paths: ["/etc/shadow", "**/*.key"],
        deny: ["rm -rf /", "mkfs *"],
        budgets: {
          calls_per_min: 30,
          changes_per_run: 0,
          run_ttl: "2h",
          max_denials_per_min: 5,
        },
        redact: { vault_secrets: true, patterns: "default" },
        allow_tunnels: false,
      },
    },
    record_output: true,
    approval_timeout_secs: 300,
    trusted_tag_sources: ["aws-prod"],
    config_path: "/home/ana/.config/bayesian-ssh/envs/default/config.json",
    warnings: {},
    available_sources: ["aws-prod", "terraform-eu", "k8s-prod"],
    clients: [
      {
        id: "claude-code",
        label: "Claude Code",
        config_path: "/home/ana/.claude.json",
        present: true,
        configured: true,
      },
      {
        id: "cursor",
        label: "Cursor",
        config_path: "/home/ana/.cursor/mcp.json",
        present: true,
        configured: true,
      },
      {
        id: "codex",
        label: "Codex",
        config_path: "/home/ana/.codex/config.toml",
        present: true,
        configured: false,
      },
      {
        id: "antigravity",
        label: "Antigravity",
        config_path: "/home/ana/.gemini/antigravity/mcp_config.json",
        present: true,
        configured: false,
      },
    ],
  };

  const history = [
    {
      connection_name: "web-prod",
      started_at: iso(4),
      status: "Active",
    },
    {
      connection_name: "db-prod",
      started_at: iso(19),
      ended_at: iso(7),
      status: "Success",
      exit_code: 0,
      duration: [720, 0],
    },
    {
      connection_name: "api-eu",
      started_at: iso(42),
      ended_at: iso(35),
      status: "Success",
      exit_code: 0,
      duration: [418, 0],
    },
    {
      connection_name: "staging-web",
      started_at: iso(95),
      ended_at: iso(81),
      status: "Terminated",
      exit_code: 0,
      duration: [840, 0],
    },
    {
      connection_name: "k8s-node-1",
      started_at: iso(165),
      ended_at: iso(140),
      status: "Success",
      exit_code: 0,
      duration: [1500, 0],
    },
    {
      connection_name: "edge-cf",
      started_at: iso(240),
      ended_at: iso(238),
      status: { Error: "Connection timed out" },
      exit_code: 255,
      duration: [120, 0],
    },
    {
      connection_name: "web-prod",
      started_at: iso(310),
      ended_at: iso(282),
      status: "Success",
      exit_code: 0,
      duration: [1680, 0],
    },
    {
      connection_name: "az-analytics",
      started_at: iso(540),
      ended_at: iso(515),
      status: "Disconnected",
      exit_code: 0,
      duration: [1500, 0],
    },
    {
      connection_name: "ci-runner",
      started_at: iso(720),
      ended_at: iso(718),
      status: "Terminated",
      exit_code: 130,
      duration: [96, 0],
    },
  ];

  const teamsData = {
    status: {
      identity: {
        email: "ana@example.com",
        server_url: "https://teams.example.com",
        device_id: "dev-ana-1",
      },
      unlocked: true,
      fingerprint: ADMIN_FP,
      teams: [
        {
          team_id: "team-platform",
          source_id: "src-team-platform",
          name: "platform",
          hosts: 6,
          last_sync_at: iso(8),
        },
        {
          team_id: "team-data",
          source_id: "src-team-data",
          name: "data-eng",
          hosts: 3,
          last_sync_at: iso(45),
        },
      ],
    },
    attention: [
      {
        team_id: "team-platform",
        role: "admin",
        pending_devices: 1,
        waiting_for_key: false,
        removed: false,
      },
      {
        team_id: "team-data",
        role: "member",
        pending_devices: 0,
        waiting_for_key: false,
        removed: false,
      },
    ],
    members: [
      {
        email: "ana@example.com",
        role: "admin",
        devices: [
          { name: "ana-workstation", fingerprint: ADMIN_FP },
        ],
      },
      {
        email: "dev@example.com",
        role: "member",
        devices: [
          { name: "dev-laptop", fingerprint: MEMBER_FP },
        ],
      },
      {
        email: "sam@example.com",
        role: "member",
        devices: [
          { name: "sam-macbook", fingerprint: PENDING_FP },
        ],
      },
    ],
    pending: [
      {
        email: "sam@example.com",
        device: { name: "sam-macbook", fingerprint: PENDING_FP },
      },
    ],
    audit: {
      lines: [
        {
          occurred_at: iso(6),
          received_at: iso(6),
          kind: "session_start",
          who: "ana@example.com",
          device_name: "ana-workstation",
          host: "web-prod",
          client_ip: "198.51.100.14",
          check: "valid",
        },
        {
          occurred_at: iso(21),
          received_at: iso(21),
          kind: "session_start",
          who: "dev@example.com",
          device_name: "dev-laptop",
          host: "db-prod",
          client_ip: "198.51.100.28",
          check: "valid",
        },
        {
          occurred_at: iso(48),
          received_at: iso(48),
          kind: "host_update",
          who: "ana@example.com",
          device_name: "ana-workstation",
          host: "api-eu",
          client_ip: "198.51.100.14",
          check: "valid",
        },
        {
          occurred_at: iso(115),
          received_at: iso(114),
          kind: "device_grant",
          who: "ana@example.com",
          device_name: "ana-workstation",
          host: "dev-laptop",
          client_ip: "198.51.100.14",
          check: "valid",
        },
        {
          occurred_at: iso(220),
          received_at: iso(220),
          kind: "session_start",
          who: "dev@example.com",
          device_name: "dev-laptop",
          host: "k8s-node-1",
          client_ip: "198.51.100.28",
          check: "valid",
        },
      ],
      chains: 2,
      verified_events: 5,
      problems: [],
      invalid_events: 0,
      complete: true,
      clean: true,
    },
  };

  return {
    connections,
    tunnels,
    snippets,
    workspaces,
    sshKeys,
    liveRun,
    liveEvents,
    sampleHandoff,
    aiReportsList,
    aiReportsById,
    aiSettings,
    history,
    teamsData,
  };
}

/**
 * Returns an init script string that installs the Tauri IPC mock + demo data
 * into a Playwright page before the SvelteKit app boots.
 */
export function buildDemoInitScript(opts = {}) {
  const {
    theme = "dark",
    density = "comfortable",
    includeAiLive = false,
    includeHandoff = false,
    includePendingApproval = true,
    activeTunnels = ["tun-pg-prod"],
    teamsEnabled = true,
    certWarnings = false,
  } = opts;

  const data = createDemoData();
  const aiRuns = includeAiLive
    ? [
        {
          ...data.liveRun,
          pending: includePendingApproval ? data.liveRun.pending : [],
        },
      ]
    : [];
  const aiHandoffs = includeHandoff ? [data.sampleHandoff] : [];
  const aiEvents = includeAiLive ? { [DEMO_RUN_ID]: data.liveEvents } : {};

  const bootstrap = `
    (() => {
      const D = ${JSON.stringify(data)};
      const OPTS = ${JSON.stringify({
        theme,
        density,
        activeTunnels,
        teamsEnabled,
        certWarnings,
      })};

      // Seed window knobs read by tauri-mock
      window.__MOCK_TUNNELS = D.tunnels;
      window.__MOCK_SNIPPETS = D.snippets;
      window.__MOCK_WORKSPACES = D.workspaces;
      window.__MOCK_AI_RUNS = ${JSON.stringify(aiRuns)};
      window.__MOCK_AI_EVENTS = ${JSON.stringify(aiEvents)};
      window.__MOCK_AI_HANDOFFS = ${JSON.stringify(aiHandoffs)};
      window.__MOCK_AI_REPORTS = D.aiReportsList;
      window.__MOCK_AI_REPORT = D.aiReportsById;
      window.__MOCK_AI_SETTINGS = D.aiSettings;

      // Clean demo state held inside overrides
      let demoConns = D.connections.map((c) => ({ ...c }));
      let demoSettings = {
        theme: OPTS.theme,
        density: OPTS.density,
        auto_start_agent: false,
        kerberos_warn_minutes: 15,
        monitor_kerberos: true,
        default_user: "deploy",
        default_port: 22,
        timezone: "system",
        enable_sftp: true,
        onboarding_complete: true,
      };
      const demoActiveTunnels = new Map();
      for (const tid of OPTS.activeTunnels || []) {
        demoActiveTunnels.set(tid, {
          state: "active",
          since: new Date(Date.now() - 18 * 60000).toISOString(),
          active_conns: tid === "tun-pg-prod" ? 3 : 1,
        });
      }
      let grantedPending = false;

      window.__MOCK_OVERRIDES = {
        get_app_version: () => "2.18.0",
        get_connections: (a) => {
          let r = demoConns;
          if (a && a.query) {
            const q = String(a.query).toLowerCase();
            r = r.filter((c) => (c.name + " " + c.host + " " + c.user).toLowerCase().includes(q));
          }
          if (a && a.tagFilter) {
            r = r.filter((c) => c.tags.includes(a.tagFilter));
          }
          return r;
        },
        get_stats: () => ({
          total_connections: demoConns.length,
          most_used: demoConns[0],
          recently_used: demoConns.slice(0, 4),
          by_tag: demoConns.reduce((acc, c) => {
            for (const t of c.tags) acc[t] = (acc[t] || 0) + 1;
            return acc;
          }, {}),
        }),
        get_workspace_info: () => ({
          active_env: "default",
          config_root: "/home/ana/.config/bayesian-ssh",
          env_dir: "/home/ana/.config/bayesian-ssh/envs/default",
          config_path: "/home/ana/.config/bayesian-ssh/envs/default/config.json",
          database_path: "/home/ana/.config/bayesian-ssh/envs/default/db.sqlite",
          ssh_config_path: "/home/ana/.ssh/config",
          default_user: "deploy",
          default_port: 22,
          search_mode: "bayesian",
          log_level: "info",
          auto_save_history: true,
          max_history_size: 1000,
        }),
        load_desktop_settings: () => demoSettings,
        save_desktop_settings: (a) => {
          if (a && a.settings) demoSettings = { ...demoSettings, ...a.settings };
          return null;
        },
        list_ssh_keys: () => D.sshKeys,
        check_env_cert_expiry: () =>
          OPTS.certWarnings
            ? [
                {
                  key_path: "~/.ssh/id_ed25519_staging",
                  cert_path: "/home/ana/.ssh/id_ed25519_staging-cert.pub",
                  key_id: "staging-deploy@example.com",
                  principals: ["ubuntu"],
                  expired: false,
                  expiring_soon: true,
                  seconds_remaining: 840,
                  valid_before: Math.floor(Date.now() / 1000) + 840,
                  summary: "cert valid (14m left, principals: ubuntu)",
                  connection_names: ["staging-web"],
                },
              ]
            : [],
        get_history: () => D.history,
        get_agent_status: () => ({
          active: true,
          socket_path: "/run/user/1000/ssh-agent.sock",
          keys: ["ED25519 SHA256:9xK4mN7pQ2rT5vW8yB1dF3hJ6kL0sZ ana@example.com"],
        }),
        get_kerberos_status: () => ({
          tools_available: true,
          client_configured: true,
          has_ticket: true,
          valid: true,
          principal: "ana@EXAMPLE.COM",
          suggested_principal: "ana@EXAMPLE.COM",
          default_realm: "EXAMPLE.COM",
          config_path: "/etc/krb5.conf",
          cache_path: "/tmp/krb5cc_1000",
          expires_at: Math.floor(Date.now() / 1000) + 3600 * 6,
          renew_until: Math.floor(Date.now() / 1000) + 3600 * 24 * 6,
          renewable: true,
          seconds_remaining: 3600 * 6,
        }),
        list_active_tunnels: () =>
          Array.from(demoActiveTunnels.entries()).map(([tunnel_id, state]) => ({
            tunnel_id,
            state,
          })),
        start_tunnel: (a) => {
          const tid = a && a.id;
          const state = {
            state: "active",
            since: new Date().toISOString(),
            active_conns: 1,
          };
          demoActiveTunnels.set(tid, state);
          window.__MOCK_EMIT("tunnel-status", { tunnel_id: tid, state });
          return { tunnel_id: tid, state };
        },
        stop_tunnel: (a) => {
          const tid = a && a.id;
          demoActiveTunnels.delete(tid);
          const state = { state: "stopped" };
          window.__MOCK_EMIT("tunnel-status", { tunnel_id: tid, state });
          return { tunnel_id: tid, state };
        },
        explain_connection_rank: (a) => {
          const key = a && (a.nameOrId || a.name_or_id);
          const target = demoConns.find((c) => c.id === key || c.name === key) || demoConns[0];
          const rank = Math.max(1, demoConns.findIndex((c) => c.id === target.id) + 1);
          const q = a && a.query ? String(a.query).trim() : null;
          return {
            connection_id: target.id,
            connection_name: target.name,
            host: target.host,
            user: target.user,
            last_used: target.last_used || null,
            query: q || null,
            score: 2.28,
            rank,
            total_connections: demoConns.length,
            prediction_enabled: true,
            capture_cwd: true,
            reason: "5/6 of your sessions from ~/work/platform-api",
            prev_connection_name: "api-eu",
            breakdown: {
              prior: 0.58,
              likelihood: q ? 0.92 : 1.0,
              recency: 0.95,
              success: 1.0,
              repo: 2.25,
              branch: 1.45,
              hour: 1.38,
              weekday: 1.15,
              after_prev: 1.85,
              network: 1.32,
              context_factor: 4.35,
              repo_hits: 5,
              branch_hits: 4,
              hour_hits: 5,
              weekday_hits: 3,
              after_prev_hits: 4,
              network_hits: 5,
              total_w: 6,
            },
            context: {
              cwd: "/home/ana/work/platform-api",
              git_root: "/home/ana/work/platform-api",
              git_branch: "main",
              hour: 14,
              weekday: 2,
              prev_connection_id: "conn-api-eu",
              network_context: "net:tailscale0",
            },
          };
        },
        list_remote_directory: async (a) => {
          const p = (a && a.remotePath) || "/srv/app";
          const join = (n) => (p.endsWith("/") ? p + n : p + "/" + n);
          const e = (name, is_dir, size, permissions, modified) => ({
            name,
            path: join(name),
            is_dir,
            size,
            permissions,
            modified,
          });
          return [
            e("releases", true, 4096, "drwxr-xr-x", "Nov 29 09:42"),
            e("nginx", true, 4096, "drwxr-xr-x", "Nov 29 09:15"),
            e("logs", true, 4096, "drwxr-x---", "Nov 29 10:01"),
            e("backups", true, 4096, "drwxr-x---", "Nov 28 03:00"),
            e("scripts", true, 4096, "drwxr-xr-x", "Nov 24 16:20"),
            e("current", false, 24, "lrwxrwxrwx", "Nov 29 09:42"),
            e("docker-compose.yml", false, 2418, "-rw-r--r--", "Nov 28 18:10"),
            e("app.conf", false, 1692, "-rw-r--r--", "Nov 29 09:50"),
            e("deploy.sh", false, 3140, "-rwxr-xr-x", "Nov 25 11:30"),
            e("healthcheck.sh", false, 842, "-rwxr-xr-x", "Nov 21 14:05"),
            e("pg-backup-2026-11-29.sql.gz", false, 148291040, "-rw-r-----", "Nov 29 03:04"),
            e("README.md", false, 4820, "-rw-r--r--", "Nov 18 10:00"),
          ];
        },
        teams_status: () =>
          OPTS.teamsEnabled
            ? D.teamsData.status
            : { identity: null, unlocked: false, fingerprint: null, teams: [] },
        teams_attention: () =>
          OPTS.teamsEnabled
            ? D.teamsData.attention.map((t) =>
                grantedPending && t.team_id === "team-platform"
                  ? { ...t, pending_devices: 0 }
                  : t,
              )
            : [],
        teams_members: () => D.teamsData.members,
        teams_pending: () => (grantedPending ? [] : D.teamsData.pending),
        teams_grant: (args) => {
          grantedPending = true;
          return {
            email: "sam@example.com",
            device: { name: "sam-macbook", fingerprint: args && args.fingerprint },
          };
        },
        teams_audit: () => D.teamsData.audit,
        teams_billing: () => ({
          billing_enabled: false,
          plan: "free",
          free_seats: 3,
          paid_seats: 0,
          seat_limit: 3,
          seats_used: 3,
          status: null,
          interval: null,
          current_period_end: null,
          cancel_at_period_end: false,
          read_only: false,
        }),
        ai_decide: () => null,
      };
    })();
  `;

  return `${bootstrap}\n${BASE_MOCK_SOURCE}`;
}
