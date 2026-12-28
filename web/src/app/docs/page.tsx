import type { Metadata } from "next";
import { LandingHeader } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import {
    Book,
    Code,
    ExternalLink,
    Github,
    Rocket,
    ShieldCheck,
    Bell,
    RefreshCw,
    Puzzle,
    Zap,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "Documentation — Self-Hosting, API & Deployment Guides",
    description:
        "Self-host ComputeHub v0.9.0 in one command with Docker Compose. Configure RunPod and Vast.ai API keys, automate GPU deployments via REST API, and set up cost-limit auto-shutdown.",
    alternates: {
        canonical: "https://computehub.pardpro.ca/docs",
    },
    openGraph: {
        title: "ComputeHub Documentation — Self-Hosting, API & Guides",
        description:
            "1-command Docker Compose quickstart, local auth & optional Clerk setup, REST API reference, automation guides, and ready-to-use GPU templates.",
        url: "https://computehub.pardpro.ca/docs",
        type: "website",
    },
};

const templates = [
    {
        name: "PyTorch 2.4 + CUDA 12.4",
        image: "runpod/pytorch:2.4.0-py3.11-cuda12.4.1-devel-ubuntu22.04",
        gpu: "RTX 4090 / A100 / H100",
        ports: "22/tcp (SSH), 8888/http",
        description: "Pre-configured deep learning training environment with PyTorch, FlashAttention, and SSH access.",
    },
    {
        name: "JupyterLab Data Science",
        image: "jupyter/scipy-notebook:latest",
        gpu: "RTX 3090 / RTX 4090 / L40S",
        ports: "8888/http (JupyterLab)",
        description: "Interactive notebook workspace with token auth and persistent /workspace volume mount.",
    },
    {
        name: "ComfyUI Image & Video Studio",
        image: "yanwk/comfyui-boot:cu124-slim",
        gpu: "RTX 4090 (24GB) / L40S (48GB)",
        ports: "8188/http (Web UI)",
        description: "Node-based diffusion workflow UI ready for Flux, SDXL, and video generation models.",
    },
    {
        name: "vLLM Llama 3.1 / 3.3 Inference",
        image: "vllm/vllm-openai:latest",
        gpu: "A100 80GB / H100 80GB",
        ports: "8000/http (OpenAI-compatible API)",
        description: "High-throughput OpenAI-compatible inference server with PagedAttention and tensor parallelism.",
    },
];

export default function DocsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-cream-50 text-text-primary">
            <LandingHeader />

            <main className="flex-1 pt-24 pb-16">
                <div className="container px-4 md:px-6 max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-14">
                        <span className="inline-flex items-center rounded-full border border-cream-200 bg-cream-100 px-3 py-1 text-xs font-medium text-text-secondary mb-4">
                            ComputeHub v0.9.0 · Open-Source Self-Hosted (MIT)
                        </span>
                        <h1 className="homepage-h1 md:homepage-h1 homepage-h1-mobile tracking-tight mb-4">
                            Documentation
                        </h1>
                        <p className="homepage-body text-text-secondary max-w-2xl mx-auto mb-6">
                            Self-host ComputeHub in minutes with Docker Compose, connect RunPod &amp; Vast.ai, and automate multi-cloud GPU workloads via the REST API.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <Link href="#getting-started">
                                <Button className="bg-brand text-white hover:bg-brand-dark">
                                    Quickstart Guide
                                </Button>
                            </Link>
                            <Link
                                href="https://github.com/roc-chiang/computehub"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button variant="outline" className="border-cream-200 gap-2">
                                    <Github className="h-4 w-4" />
                                    GitHub Repository
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Quick Navigation Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <Link href="#getting-started" className="p-6 bg-cream-100 rounded-lg border border-cream-200 hover:border-brand transition-colors">
                            <Rocket className="h-8 w-8 text-brand mb-4" />
                            <h3 className="homepage-h4 text-text-primary mb-2">Getting Started</h3>
                            <p className="homepage-small text-text-secondary">
                                1-command Docker Compose setup with local auth &amp; dry-run mode
                            </p>
                        </Link>

                        <Link href="#api" className="p-6 bg-cream-100 rounded-lg border border-cream-200 hover:border-brand transition-colors">
                            <Code className="h-8 w-8 text-brand mb-4" />
                            <h3 className="homepage-h4 text-text-primary mb-2">API Reference</h3>
                            <p className="homepage-small text-text-secondary">
                                Local auth tokens, deployment endpoints, and interactive Swagger UI
                            </p>
                        </Link>

                        <Link href="#guides" className="p-6 bg-cream-100 rounded-lg border border-cream-200 hover:border-brand transition-colors">
                            <Book className="h-8 w-8 text-brand mb-4" />
                            <h3 className="homepage-h4 text-text-primary mb-2">Guides</h3>
                            <p className="homepage-small text-text-secondary">
                                Cost-limit auto-shutdown, auto-restart, alerts &amp; custom providers
                            </p>
                        </Link>

                        <Link href="#examples" className="p-6 bg-cream-100 rounded-lg border border-cream-200 hover:border-brand transition-colors">
                            <Zap className="h-8 w-8 text-brand mb-4" />
                            <h3 className="homepage-h4 text-text-primary mb-2">Examples</h3>
                            <p className="homepage-small text-text-secondary">
                                PyTorch, Jupyter, ComfyUI, Llama templates &amp; Compose config
                            </p>
                        </Link>
                    </div>

                    {/* 1. Getting Started */}
                    <section id="getting-started" className="mb-16 scroll-mt-24">
                        <h2 className="homepage-h2 text-text-primary mb-6">Getting Started</h2>
                        <div className="space-y-6">
                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <h3 className="homepage-h3 text-text-primary mb-3">1. 1-Command Docker Compose Quickstart (No Clerk Required)</h3>
                                <p className="homepage-body text-text-secondary mb-4">
                                    ComputeHub v0.9.0 ships with <code className="px-1.5 py-0.5 rounded bg-cream-200/70 text-text-primary text-sm">AUTH_MODE=local</code> and <code className="px-1.5 py-0.5 rounded bg-cream-200/70 text-text-primary text-sm">DRY_RUN=true</code> out of the box so you can evaluate the full dashboard locally without creating external accounts or spending GPU credits.
                                </p>
                                <pre className="bg-cream-50 p-4 rounded border border-cream-200 overflow-x-auto">
                                    <code className="text-sm text-text-primary">
{`git clone https://github.com/roc-chiang/computehub.git
cd computehub

# Start API (port 8000), Web UI (port 3000), and PostgreSQL
AUTH_MODE=local DRY_RUN=true docker compose -f docker-compose.local.yaml up -d

# Open the dashboard in your browser
# http://localhost:3000`}
                                    </code>
                                </pre>
                            </div>

                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <h3 className="homepage-h3 text-text-primary mb-3">2. Bind GPU Provider API Keys (RunPod &amp; Vast.ai)</h3>
                                <p className="homepage-body text-text-secondary mb-4">
                                    When you are ready to provision real GPU instances, disable dry-run mode (<code className="px-1.5 py-0.5 rounded bg-cream-200/70 text-text-primary text-sm">DRY_RUN=false</code>) and bind your provider keys via environment variables or the dashboard under <strong>Admin &rarr; Providers</strong>. Keys are encrypted at rest with your instance&apos;s encryption key.
                                </p>
                                <pre className="bg-cream-50 p-4 rounded border border-cream-200 overflow-x-auto">
                                    <code className="text-sm text-text-primary">
{`# .env (backend service)
DRY_RUN=false
RUNPOD_API_KEY=rpa_xxxxxxxxxxxxxxxxxxxx
VAST_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxx`}
                                    </code>
                                </pre>
                            </div>

                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <h3 className="homepage-h3 text-text-primary mb-3">3. Optional: Production Auth with Clerk</h3>
                                <p className="homepage-body text-text-secondary mb-4">
                                    For multi-user team deployments with OAuth/SSO, switch <code className="px-1.5 py-0.5 rounded bg-cream-200/70 text-text-primary text-sm">AUTH_MODE=clerk</code> and provide your Clerk keys. Local mode remains recommended for single-operator self-hosting.
                                </p>
                                <pre className="bg-cream-50 p-4 rounded border border-cream-200 overflow-x-auto">
                                    <code className="text-sm text-text-primary">
{`AUTH_MODE=clerk
NEXT_PUBLIC_AUTH_MODE=clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_xxxxxxxx
CLERK_SECRET_KEY=sk_live_xxxxxxxx`}
                                    </code>
                                </pre>
                            </div>
                        </div>
                    </section>

                    {/* 2. API Reference */}
                    <section id="api" className="mb-16 scroll-mt-24">
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                            <h2 className="homepage-h2 text-text-primary">API Reference</h2>
                            <Link
                                href="http://localhost:8000/api/v1/docs"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                            >
                                Open local Swagger UI (/api/v1/docs)
                                <ExternalLink className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="space-y-6">
                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <h3 className="homepage-h3 text-text-primary mb-3">Authenticate (Local Mode)</h3>
                                <p className="homepage-body text-text-secondary mb-4">
                                    Obtain a JWT bearer token from <code className="px-1.5 py-0.5 rounded bg-cream-200/70 text-text-primary text-sm">POST /api/v1/auth/local/login</code> on your self-hosted backend.
                                </p>
                                <pre className="bg-cream-50 p-4 rounded border border-cream-200 overflow-x-auto">
                                    <code className="text-sm text-text-primary">
{`TOKEN=$(curl -s -X POST http://localhost:8000/api/v1/auth/local/login \\
  -H "Content-Type: application/json" \\
  -d '{"email": "admin@computehub.local", "password": "changeme"}' \\
  | jq -r '.access_token')`}
                                    </code>
                                </pre>
                            </div>

                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <h3 className="homepage-h3 text-text-primary mb-3">List &amp; Create GPU Deployments</h3>
                                <p className="homepage-body text-text-secondary mb-4">
                                    Use the bearer token to query active instances or launch a new GPU pod via <code className="px-1.5 py-0.5 rounded bg-cream-200/70 text-text-primary text-sm">/api/v1/deployments</code>. Full OpenAPI schemas are served at <code className="px-1.5 py-0.5 rounded bg-cream-200/70 text-text-primary text-sm">/api/v1/docs</code>.
                                </p>
                                <pre className="bg-cream-50 p-4 rounded border border-cream-200 overflow-x-auto">
                                    <code className="text-sm text-text-primary">
{`# List deployments
curl -H "Authorization: Bearer $TOKEN" \\
  http://localhost:8000/api/v1/deployments

# Create a new deployment
curl -X POST http://localhost:8000/api/v1/deployments \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "llama3-finetune",
    "provider": "runpod",
    "gpu_type": "NVIDIA RTX 4090",
    "gpu_count": 1,
    "image": "runpod/pytorch:2.4.0-py3.11-cuda12.4.1-devel-ubuntu22.04"
  }'`}
                                    </code>
                                </pre>
                            </div>
                        </div>
                    </section>

                    {/* 3. Guides */}
                    <section id="guides" className="mb-16 scroll-mt-24">
                        <h2 className="homepage-h2 text-text-primary mb-6">Operational Guides</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <ShieldCheck className="h-5 w-5 text-brand" />
                                    <h3 className="homepage-h4 text-text-primary">Cost-Limit Auto-Shutdown</h3>
                                </div>
                                <p className="homepage-small text-text-secondary mb-3">
                                    Prevent runaway GPU bills by attaching a maximum spend threshold or idle duration rule to any deployment or project.
                                </p>
                                <ul className="space-y-1.5 homepage-small text-text-secondary list-disc pl-5">
                                    <li>Open <strong>Automation &rarr; Rules</strong> and create a <em>Cost Limit</em> rule (e.g., stop instance if spend &ge; $25).</li>
                                    <li>The background monitor evaluates accrued hourly cost every minute and issues a graceful stop/terminate via the provider adapter.</li>
                                    <li>Pair with Telegram or Webhook alerts so you are notified before and after shutdown.</li>
                                </ul>
                            </div>

                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <RefreshCw className="h-5 w-5 text-brand" />
                                    <h3 className="homepage-h4 text-text-primary">Auto-Restart &amp; Health Checks</h3>
                                </div>
                                <p className="homepage-small text-text-secondary mb-3">
                                    Keep spot and community-cloud training jobs resilient when hosts preempt or containers exit unexpectedly.
                                </p>
                                <ul className="space-y-1.5 homepage-small text-text-secondary list-disc pl-5">
                                    <li>Enable <strong>Health Checks</strong> with an HTTP endpoint (e.g. <code className="text-xs">/health</code>) or container status polling.</li>
                                    <li>Configure retry backoff and max restart attempts under <strong>Automation &rarr; Auto-Restart</strong>.</li>
                                    <li>Mount persistent network volumes so checkpoints survive restarts.</li>
                                </ul>
                            </div>

                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <Bell className="h-5 w-5 text-brand" />
                                    <h3 className="homepage-h4 text-text-primary">Telegram &amp; Webhook Alerts</h3>
                                </div>
                                <p className="homepage-small text-text-secondary mb-3">
                                    Receive real-time notifications for deployment ready events, health failures, and cost threshold triggers.
                                </p>
                                <ul className="space-y-1.5 homepage-small text-text-secondary list-disc pl-5">
                                    <li>Create a bot via <strong>@BotFather</strong> and add <code className="text-xs">TELEGRAM_BOT_TOKEN</code> + your chat ID in <strong>Settings &rarr; Notifications</strong>.</li>
                                    <li>Or configure any JSON webhook URL (Slack, Discord, n8n, PagerDuty) with HMAC signature verification.</li>
                                </ul>
                            </div>

                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <Puzzle className="h-5 w-5 text-brand" />
                                    <h3 className="homepage-h4 text-text-primary">Adding a New Provider Adapter</h3>
                                </div>
                                <p className="homepage-small text-text-secondary mb-3">
                                    Extend ComputeHub to any cloud or on-prem GPU cluster by implementing the base provider interface.
                                </p>
                                <ul className="space-y-1.5 homepage-small text-text-secondary list-disc pl-5">
                                    <li>Subclass <code className="text-xs">BaseProvider</code> in <code className="text-xs">core/providers/</code> and implement <code className="text-xs">list_gpus</code>, <code className="text-xs">deploy</code>, <code className="text-xs">stop</code>, and <code className="text-xs">get_status</code>.</li>
                                    <li>Register your adapter in the provider factory and add unit tests with <code className="text-xs">DRY_RUN=true</code>.</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* 4. Examples */}
                    <section id="examples" className="mb-16 scroll-mt-24">
                        <h2 className="homepage-h2 text-text-primary mb-6">Templates &amp; Configuration Examples</h2>

                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            {templates.map((tpl) => (
                                <div key={tpl.name} className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                    <h3 className="homepage-h4 text-text-primary mb-2">{tpl.name}</h3>
                                    <p className="homepage-small text-text-secondary mb-3">{tpl.description}</p>
                                    <div className="space-y-1 text-xs text-text-secondary font-mono bg-cream-50 p-3 rounded border border-cream-200">
                                        <div><span className="text-text-primary font-semibold">Image:</span> {tpl.image}</div>
                                        <div><span className="text-text-primary font-semibold">Recommended GPU:</span> {tpl.gpu}</div>
                                        <div><span className="text-text-primary font-semibold">Ports:</span> {tpl.ports}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                            <h3 className="homepage-h3 text-text-primary mb-3">Sample <code className="text-base">docker-compose.yaml</code> Environment Snippet</h3>
                            <p className="homepage-body text-text-secondary mb-4">
                                Minimal environment configuration for a self-hosted ComputeHub stack with local authentication, PostgreSQL, and RunPod/Vast.ai adapters:
                            </p>
                            <pre className="bg-cream-50 p-4 rounded border border-cream-200 overflow-x-auto">
                                <code className="text-sm text-text-primary">
{`services:
  api:
    image: ghcr.io/roc-chiang/computehub-api:v0.9.0
    ports:
      - "8000:8000"
    environment:
      AUTH_MODE: local
      DRY_RUN: "true"
      DATABASE_URL: postgresql://computehub:computehub@db:5432/computehub
      JWT_SECRET: replace-with-32-byte-random-secret
      RUNPOD_API_KEY: \${RUNPOD_API_KEY:-}
      VAST_API_KEY: \${VAST_API_KEY:-}

  web:
    image: ghcr.io/roc-chiang/computehub-web:v0.9.0
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_AUTH_MODE: local
      NEXT_PUBLIC_API_URL: http://localhost:8000
      INTERNAL_API_URL: http://api:8000`}
                                </code>
                            </pre>
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="mb-8">
                        <h2 className="homepage-h2 text-text-primary mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <h3 className="homepage-h4 text-text-primary mb-2">How much does ComputeHub cost?</h3>
                                <p className="homepage-body text-text-secondary">
                                    ComputeHub is open-source under the MIT License and free to self-host forever. Optional Pro automation features (cost-limit auto-shutdown, auto-restart, Telegram/Webhook alerts) unlock with a one-time $49 lifetime license. See the <Link href="/pricing" className="text-brand hover:underline">Pricing page</Link> for details.
                                </p>
                            </div>

                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <h3 className="homepage-h4 text-text-primary mb-2">Which GPU providers are supported?</h3>
                                <p className="homepage-body text-text-secondary">
                                    Direct deployment adapters are available for RunPod, Vast.ai, and Local/Dry-Run mode, while our <Link href="/gpu-pricing" className="text-brand hover:underline">2026 GPU Pricing Index</Link> tracks hourly pricing across RunPod, Vast.ai, Lambda, CoreWeave, Modal, AWS, and GCP.
                                </p>
                            </div>

                            <div className="p-6 bg-cream-100 rounded-lg border border-cream-200">
                                <h3 className="homepage-h4 text-text-primary mb-2">Can I use my own Docker images?</h3>
                                <p className="homepage-body text-text-secondary">
                                    Yes. You can deploy any public Docker Hub / GHCR image or configure private registry credentials directly in your deployment template.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
