import type { Metadata } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Scale,
} from "lucide-react";

import { Footer } from "@/components/landing/footer";
import { LandingHeader } from "@/components/landing/header";
import {
  GPU_PRICING_INDEX,
  PRICING_INDEX_AS_OF,
} from "@/lib/gpu-pricing-index";

export const dynamic = "force-static";

const display = Newsreader({ subsets: ["latin"], variable: "--font-index-display" });
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-index-sans",
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://computehub.pardpro.ca";
const pageUrl = `${siteUrl}/compare/runpod-vs-vastai`;

export const metadata: Metadata = {
  title: {
    absolute:
      "RunPod vs Vast.ai (2026): GPU Pricing, Reliability & Cloud Comparison | ComputeHub",
  },
  description:
    "Objective 2026 comparison of RunPod vs Vast.ai across GPU pricing models, H100/A100/RTX 4090 availability, reliability, APIs, billing, and when to run workloads across both clouds.",
  keywords: [
    "runpod vs vast.ai",
    "runpod vs vast ai pricing",
    "cheapest gpu cloud 2026",
    "gpu rental comparison",
    "vast.ai vs runpod reliability",
    "multi-cloud gpu dashboard",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "RunPod vs Vast.ai (2026): GPU Pricing, Reliability & Cloud Comparison",
    description:
      "Compare RunPod's published Community & Secure Cloud rates against Vast.ai's peer-to-peer GPU marketplace across pricing, SLA, APIs, and workloads.",
    type: "article",
    url: pageUrl,
  },
};

const formatPrice = (price: number, digits = 2) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(price);

const comparisonRows = [
  {
    dimension: "Pricing model",
    runpod:
      "Published, fixed per-GPU hourly rate card across Community Cloud (partner datacenters) and Secure Cloud (Tier-3/4 audited facilities), plus optional spot/interruptible pods.",
    vastai:
      "Dynamic peer-to-peer marketplace where independent hosts set their own hourly compute, storage, and bandwidth rates. Prices move continuously with live supply and demand.",
  },
  {
    dimension: "Reliability & SLA",
    runpod:
      "Consistent container lifecycle, vetted Secure Cloud datacenters, SOC-2 aligned enterprise options, and predictable uptime suitable for production inference and long training runs.",
    vastai:
      "Varies by individual host machine. Verified datacenter hosts with 99%+ reliability scores perform well, while unverified community hosts carry higher interruption and network variance.",
  },
  {
    dimension: "GPU availability (H100, A100, L40S, RTX 4090)",
    runpod:
      "Deep inventory of datacenter GPUs (H200 SXM, H100 SXM/PCIe, A100 80GB, L40S, RTX A6000) alongside RTX 4090/3090 pods with fast container cold starts.",
    vastai:
      "Broadest long-tail supply of consumer and workstation GPUs (RTX 4090, RTX 3090, RTX A6000, multi-card 4×/8× rigs) plus growing verified H100/A100 datacenter listings.",
  },
  {
    dimension: "API & Automation",
    runpod:
      "Clean GraphQL and REST APIs, official Python SDK, native Serverless endpoints with autoscaling, and reusable container templates.",
    vastai:
      "Mature REST API and CLI (`vastai`) with granular search queries (reliability, CUDA version, PCIe/NVLink bandwidth, DLPerf, disk speed, max $/hr) ideal for automated bidding.",
  },
  {
    dimension: "Billing & Egress",
    runpod:
      "Per-second container billing with transparent network volume storage pricing and zero surprise egress fees on standard pods.",
    vastai:
      "Per-second billing split into three host-defined components: GPU compute ($/hr), disk storage ($/GB-month), and internet ingress/egress ($/TB). Always check host bandwidth rates.",
  },
  {
    dimension: "Best use cases",
    runpod:
      "Production LLM/diffusion APIs, multi-day fine-tuning with persistent network volumes, teams wanting predictable invoices and managed templates.",
    vastai:
      "Lowest-cost batch jobs, checkpointed training, experimentation, rendering, and price-sensitive RTX 4090/A100 workloads where you can filter hosts programmatically.",
  },
];

const decisionMatrix = [
  {
    title: "Choose RunPod when…",
    accent: "Predictability & Managed Ops",
    points: [
      "You need fixed, auditable on-demand rates for budgeting or client quotes.",
      "You run production inference or long jobs where Secure Cloud datacenter guarantees matter.",
      "You want persistent network volumes, one-click templates, or Serverless autoscaling.",
      "You prefer zero-egress surprises and uniform networking across pods.",
    ],
  },
  {
    title: "Choose Vast.ai when…",
    accent: "Lowest Unit Cost & Flexibility",
    points: [
      "You want the absolute lowest $/GPU-hour on RTX 4090, RTX 3090, or opportunistic A100/H100 hosts.",
      "Your training or batch pipeline checkpoints frequently and tolerates occasional host preemption.",
      "You need niche multi-GPU topologies (e.g., 4× or 8× RTX 4090) at consumer hardware economics.",
      "You filter hosts by verified status, reliability score, and bandwidth before provisioning.",
    ],
  },
  {
    title: "Run both together when…",
    accent: "Multi-Cloud Resilience",
    points: [
      "You run baseline production services on RunPod Secure Cloud and burst batch jobs onto Vast.ai.",
      "One provider runs low on H100 or RTX 4090 capacity during peak demand windows.",
      "You want a single dashboard to compare live offers, launch instances, and track spend across clouds.",
      "You avoid single-vendor lock-in while keeping one consistent SSH and deployment workflow.",
    ],
  },
];

const faqs = [
  {
    q: "Is Vast.ai always cheaper than RunPod in 2026?",
    a: "Often, but not always. Vast.ai's peer-to-peer marketplace frequently undercuts fixed rate cards on RTX 4090, RTX 3090, and interruptible instances. However, once you filter for verified datacenter hosts with fast internet and add separate disk and egress fees, RunPod Community Cloud rates (such as $0.49/hr RTX A6000 or $2.39/hr H100 PCIe) can match or beat Vast.ai with simpler billing.",
  },
  {
    q: "Why doesn't ComputeHub's fixed 2026 Pricing Index list static Vast.ai prices?",
    a: "Because Vast.ai is an open marketplace where individual hosts reprice GPUs dynamically based on utilization. Listing a single static price would go stale within hours. Instead, ComputeHub tracks fixed RunPod rate cards in our citable index (/gpu-pricing) and pulls real-time Vast.ai + RunPod offers side by side in the Live GPU Prices dashboard (/gpu-prices).",
  },
  {
    q: "Which is more reliable for multi-day LLM fine-tuning: RunPod or Vast.ai?",
    a: "RunPod Secure Cloud is generally the safer default for multi-day training because machines sit in audited datacenters with standardized storage and networking. Vast.ai can also run multi-day jobs reliably if you filter strictly for Verified hosts with >99% reliability scores and implement automatic checkpointing to external object storage.",
  },
  {
    q: "Can I manage both RunPod and Vast.ai from a single interface?",
    a: "Yes. ComputeHub is an open-source, self-hostable GPU control plane that connects to both RunPod and Vast.ai APIs so you can compare live availability, deploy containers, and monitor instances in one unified workspace.",
  },
];

export default function RunPodVsVastAiPage() {
  const runpodEntries = GPU_PRICING_INDEX.filter(
    (entry) => entry.provider === "RunPod"
  ).sort((a, b) => a.priceUsdPerGpuHour - b.priceUsdPerGpuHour);

  const lowestRunPod = runpodEntries[0];
  const runpodH100Sxm = runpodEntries.find((e) => e.gpu === "H100 SXM");
  const runpod4090 = runpodEntries.find(
    (e) => e.gpu === "RTX 4090" && e.product.includes("Community")
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ComputeHub", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "2026 GPU Pricing Index",
            item: `${siteUrl}/gpu-pricing`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "RunPod vs Vast.ai",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div
      className={`${display.variable} ${sans.variable} min-h-screen bg-[#f5f2e9] text-[#202522]`}
    >
      <LandingHeader />
      <main className="pt-16">
        {/* Editorial Header */}
        <header className="border-b border-[#202522] px-5 pb-8 pt-10 md:px-10 md:pb-10 md:pt-14">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#bbb5a8] pb-3 font-[family-name:var(--font-index-sans)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c625e]">
              <Link
                href="/gpu-pricing"
                className="inline-flex items-center gap-1.5 text-[#202522] hover:text-[#5b2a68]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to 2026 GPU Pricing Index
              </Link>
              <span>Cloud Comparison · Snapshot {PRICING_INDEX_AS_OF}</span>
            </div>

            <div className="grid gap-8 pb-8 pt-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.65fr)] lg:items-end">
              <div>
                <p className="mb-3 font-[family-name:var(--font-index-sans)] text-sm font-medium text-[#5c625e]">
                  Specialist GPU Cloud vs Peer-to-Peer Marketplace
                </p>
                <h1 className="max-w-4xl font-[family-name:var(--font-index-display)] text-[clamp(2.7rem,5.8vw,5.4rem)] font-medium leading-[0.94] tracking-[-0.04em]">
                  RunPod vs Vast.ai (2026)
                </h1>
              </div>
              <p className="max-w-md border-t border-[#202522] pt-4 font-[family-name:var(--font-index-sans)] text-[15px] leading-6 text-[#454b47] lg:justify-self-end">
                An objective breakdown of pricing models, datacenter reliability, GPU inventory, and API automation — plus when to run both from one dashboard.
              </p>
            </div>

            {/* Key Summary Strip */}
            <div className="grid border-y border-[#202522] font-[family-name:var(--font-index-sans)] sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "RunPod Model",
                  "Fixed Rate Card (Community & Secure)",
                ],
                [
                  "Vast.ai Model",
                  "Dynamic P2P Marketplace (Host-Priced)",
                ],
                [
                  "RunPod Verified Floor",
                  lowestRunPod
                    ? `${formatPrice(lowestRunPod.priceUsdPerGpuHour)}/hr (${lowestRunPod.gpu})`
                    : "—",
                ],
                [
                  "RunPod Flagship / Consumer",
                  `${runpodH100Sxm ? formatPrice(runpodH100Sxm.priceUsdPerGpuHour) : "—"} H100 SXM · ${
                    runpod4090 ? formatPrice(runpod4090.priceUsdPerGpuHour) : "—"
                  } 4090`,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border-b border-[#bbb5a8] px-3 py-3 sm:px-4 lg:border-b-0 lg:border-r lg:last:border-r-0"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#70766f]">
                    {label}
                  </div>
                  <div className="mt-1 text-sm font-semibold">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* Executive Summary */}
        <section className="border-b border-[#bbb5a8] bg-[#ece7dc] px-5 py-10 md:px-10 md:py-12">
          <div className="mx-auto grid max-w-7xl gap-8 font-[family-name:var(--font-index-sans)] lg:grid-cols-[17rem_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                Executive summary
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.02em]">
                Predictable Cloud vs. Open Marketplace
              </h2>
            </div>
            <div className="space-y-4 border-l-2 border-[#202522] pl-5 text-[15px] leading-7 text-[#333a35] sm:pl-7">
              <p>
                <strong>RunPod</strong> and <strong>Vast.ai</strong> are the two most popular low-cost alternatives to AWS and GCP for renting NVIDIA GPUs in 2026, yet they operate on fundamentally different architectures. RunPod publishes a transparent, fixed rate card split between Community Cloud and audited Secure Cloud tiers, making budgeting and production deployment straightforward.
              </p>
              <p>
                <strong>Vast.ai</strong> operates as an open peer-to-peer marketplace where independent datacenter operators and individual hosts list spare capacity at fluctuating market rates. When you filter carefully for verified hosts and factor in disk and bandwidth costs, Vast.ai frequently delivers the lowest raw $/GPU-hour on the market — especially for RTX 4090 and checkpointed batch jobs.
              </p>
              <p>
                <strong>The pragmatic takeaway:</strong> Most ML teams do not need to pick only one. Use RunPod Secure Cloud for steady, SLA-sensitive workloads and Vast.ai for elastic, price-sensitive bursts — or orchestrate both side by side inside{" "}
                <Link
                  href="/gpu-prices"
                  className="font-semibold text-[#5b2a68] underline underline-offset-4"
                >
                  ComputeHub&apos;s unified Live GPU Tracker
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Side-by-Side Comparison Table */}
        <section className="px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                  Head-to-head breakdown
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-[-0.015em]">
                  RunPod vs Vast.ai: Side-by-Side Comparison
                </h2>
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.11em] text-[#70766f] md:hidden">
                Swipe for full table →
              </p>
            </div>

            <div className="overflow-x-auto border-y-2 border-[#202522]">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <caption className="sr-only">
                  Side-by-side comparison of RunPod and Vast.ai across pricing, reliability, inventory, APIs, billing, and use cases
                </caption>
                <thead>
                  <tr className="border-b border-[#202522] text-[11px] uppercase tracking-[0.11em]">
                    <th className="w-48 px-3 py-3 font-semibold">Dimension</th>
                    <th className="px-3 py-3 font-semibold">RunPod (Community &amp; Secure)</th>
                    <th className="px-3 py-3 font-semibold">Vast.ai (P2P Marketplace)</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.dimension}
                      className="border-b border-[#bbb5a8] align-top last:border-0 hover:bg-[#ebe6da]"
                    >
                      <td className="px-3 py-4 text-sm font-semibold text-[#202522]">
                        {row.dimension}
                      </td>
                      <td className="px-3 py-4 text-sm leading-6 text-[#454b47]">
                        {row.runpod}
                      </td>
                      <td className="px-3 py-4 text-sm leading-6 text-[#454b47]">
                        {row.vastai}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Verified RunPod Baseline Rates + Vast.ai Marketplace Context */}
        <section className="border-y border-[#bbb5a8] bg-[#ece7dc] px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                  Verified 2026 baseline rates
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-[-0.015em]">
                  RunPod Published On-Demand Rates vs. Vast.ai Market Dynamics
                </h2>
                <p className="mt-1 text-sm text-[#5c625e]">
                  Exact RunPod rates pulled from ComputeHub&apos;s {PRICING_INDEX_AS_OF} index snapshot ({runpodEntries.length} verified records).
                </p>
              </div>
              <Link
                href="/gpu-prices"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b2a68] underline underline-offset-4"
              >
                Compare live Vast.ai &amp; RunPod offers <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.75fr)] lg:items-start">
              <div className="overflow-x-auto border-y-2 border-[#202522] bg-[#f5f2e9]">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <caption className="sr-only">
                    Verified 2026 RunPod on-demand GPU hourly rates
                  </caption>
                  <thead>
                    <tr className="border-b border-[#202522] text-[11px] uppercase tracking-[0.11em]">
                      <th className="px-3 py-3 font-semibold">GPU</th>
                      <th className="px-3 py-3 font-semibold">RunPod Tier</th>
                      <th className="px-3 py-3 text-right font-semibold">USD / GPU-hr</th>
                      <th className="px-3 py-3 text-right font-semibold">24/7 Monthly</th>
                    </tr>
                  </thead>
                  <tbody>
                    {runpodEntries.map((entry) => (
                      <tr
                        key={`${entry.gpu}-${entry.vramGb}-${entry.product}`}
                        className="border-b border-[#bbb5a8] last:border-0 hover:bg-[#ebe6da]"
                      >
                        <td className="px-3 py-3.5 text-sm">
                          {entry.gpuSlug !== "rtx-3090" ? (
                            <Link
                              href={`/gpu-pricing/${entry.gpuSlug}`}
                              className="font-semibold text-[#202522] underline decoration-[#bbb5a8] underline-offset-4 hover:text-[#5b2a68] hover:decoration-[#5b2a68]"
                            >
                              {entry.gpu}
                            </Link>
                          ) : (
                            <span className="font-semibold">{entry.gpu}</span>
                          )}
                          <span className="ml-2 text-xs text-[#6a706a]">{entry.vramGb} GB</span>
                        </td>
                        <td className="px-3 py-3.5 text-xs text-[#4f5650]">
                          {entry.product}
                        </td>
                        <td className="px-3 py-3.5 text-right text-base font-semibold tabular-nums">
                          {formatPrice(entry.priceUsdPerGpuHour)}
                        </td>
                        <td className="px-3 py-3.5 text-right text-xs font-semibold tabular-nums text-[#454b47]">
                          {formatPrice(entry.priceUsdPerGpuHour * 720, 0)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Transparent Vast.ai Marketplace Context */}
              <div className="border-2 border-[#202522] bg-[#faf7f0] p-5">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#5b2a68]">
                  <Scale className="h-3.5 w-3.5" />
                  How Vast.ai Pricing Differs
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-index-display)] text-2xl leading-tight">
                  Why Vast.ai has no fixed rate card
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-[#454b47]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5b2a68]" />
                    <span>
                      <strong>Host-driven supply:</strong> Each host sets independent on-demand and interruptible bid floors. Consumer cards like RTX 4090 and RTX 3090 regularly dip below fixed cloud rates during off-peak hours.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5b2a68]" />
                    <span>
                      <strong>Three-part invoice:</strong> Always evaluate total effective cost = GPU $/hr + disk $/GB-month + ingress/egress $/TB, especially when downloading large model weights or datasets.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5b2a68]" />
                    <span>
                      <strong>Verified datacenter filter:</strong> Filtering to Verified hosts with ≥99% reliability narrows the gap with RunPod Secure Cloud while keeping marketplace savings.
                    </span>
                  </li>
                </ul>
                <div className="mt-5 border-t border-[#bbb5a8] pt-4">
                  <Link
                    href="/gpu-prices"
                    className="inline-flex min-h-10 w-full items-center justify-center gap-2 border border-[#202522] bg-[#202522] px-4 text-xs font-semibold text-[#f5f2e9] transition-colors hover:bg-[#3f4541]"
                  >
                    <Activity className="h-3.5 w-3.5" />
                    Inspect Live Vast.ai &amp; RunPod Offers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Practical Decision Matrix */}
        <section className="border-b border-[#bbb5a8] px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                Decision matrix
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.02em]">
                Which Provider Fits Your Workload?
              </h2>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {decisionMatrix.map((col) => (
                <div
                  key={col.title}
                  className="flex flex-col border border-[#202522] bg-[#faf7f0] p-5"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#5b2a68]">
                    {col.accent}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-index-display)] text-2xl leading-tight">
                    {col.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 border-t border-[#bbb5a8] pt-4 text-sm leading-6 text-[#454b47]">
                    {col.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5b2a68]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-b border-[#bbb5a8] bg-[#ece7dc] px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-8 font-[family-name:var(--font-index-sans)] lg:grid-cols-[17rem_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                Comparison FAQ
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.02em]">
                RunPod vs Vast.ai Questions
              </h2>
            </div>
            <div className="divide-y divide-[#bbb5a8] border-y border-[#202522]">
              {faqs.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="text-base font-semibold text-[#202522]">{item.q}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#4f5650]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-Links & Open-Source CTA */}
        <section className="px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href="/compare/h100-vs-a100"
                className="group flex items-center justify-between border border-[#202522] bg-[#faf7f0] p-4 transition-colors hover:bg-[#ece7dc]"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a706a]">
                    Hardware Guide
                  </div>
                  <div className="mt-0.5 text-sm font-semibold group-hover:text-[#5b2a68]">
                    NVIDIA H100 vs A100 Pricing &amp; Performance
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#6a706a] group-hover:translate-x-0.5 group-hover:text-[#5b2a68]" />
              </Link>
              <Link
                href="/gpu-pricing"
                className="group flex items-center justify-between border border-[#202522] bg-[#faf7f0] p-4 transition-colors hover:bg-[#ece7dc]"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a706a]">
                    Benchmark Dataset
                  </div>
                  <div className="mt-0.5 text-sm font-semibold group-hover:text-[#5b2a68]">
                    2026 GPU Cloud Pricing Index
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#6a706a] group-hover:translate-x-0.5 group-hover:text-[#5b2a68]" />
              </Link>
              <Link
                href="/gpu-prices"
                className="group flex items-center justify-between border border-[#202522] bg-[#faf7f0] p-4 transition-colors hover:bg-[#ece7dc]"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a706a]">
                    Real-Time Feed
                  </div>
                  <div className="mt-0.5 text-sm font-semibold group-hover:text-[#5b2a68]">
                    Live GPU Prices Tracker
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#6a706a] group-hover:translate-x-0.5 group-hover:text-[#5b2a68]" />
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-2 border-[#202522] bg-[#ece7dc] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-index-display)] text-2xl leading-tight">
                  Use both RunPod and Vast.ai from one open-source dashboard
                </h2>
                <p className="mt-1 text-sm text-[#4f5650]">
                  Compare live availability, launch containers, and track GPU spend across RunPod and Vast.ai without vendor lock-in.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://github.com/roc-chiang/computehub"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 border border-[#202522] bg-[#202522] px-4 text-xs font-semibold text-[#f5f2e9] transition-colors hover:bg-[#3f4541]"
                >
                  <Github className="h-3.5 w-3.5" />
                  Self-Host Free on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/gpu-prices"
                  className="inline-flex min-h-10 items-center gap-2 border border-[#202522] bg-[#faf7f0] px-4 text-xs font-semibold text-[#202522] transition-colors hover:bg-[#e5e0d4]"
                >
                  <Activity className="h-3.5 w-3.5 text-[#5b2a68]" />
                  Live GPU Tracker
                </Link>
              </div>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </main>
      <Footer />
    </div>
  );
}
