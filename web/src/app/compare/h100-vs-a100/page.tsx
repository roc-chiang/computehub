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
} from "lucide-react";

import { GpuCostCalculator } from "@/components/gpu-pricing/gpu-cost-calculator";
import { Footer } from "@/components/landing/footer";
import { LandingHeader } from "@/components/landing/header";
import {
  getEntriesByGpuSlug,
  PRICING_INDEX_AS_OF,
  type PricingIndexEntry,
} from "@/lib/gpu-pricing-index";

export const dynamic = "force-static";

const display = Newsreader({ subsets: ["latin"], variable: "--font-index-display" });
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-index-sans",
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://computehub.pardpro.ca";
const pageUrl = `${siteUrl}/compare/h100-vs-a100`;

export const metadata: Metadata = {
  title: {
    absolute:
      "NVIDIA H100 vs A100 Cloud Pricing & Performance Guide (2026) | ComputeHub",
  },
  description:
    "Compare 2026 NVIDIA H100 (80GB HBM3) vs A100 (40GB/80GB HBM2e) cloud pricing per GPU-hour across RunPod, Lambda, Modal, CoreWeave, AWS, and GCP — with architecture specs, throughput-per-dollar tradeoffs, and an interactive cost calculator.",
  keywords: [
    "nvidia h100 vs a100 price",
    "h100 vs a100 cloud cost",
    "a100 vs h100 for llm",
    "gpu server cost comparison",
    "h100 sxm vs a100 sxm",
    "fp8 transformer engine h100",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "NVIDIA H100 vs A100 Cloud Pricing & Performance Guide (2026)",
    description:
      "Verified 2026 H100 vs A100 hourly cloud rates, Hopper vs Ampere specs, workload recommendations, and an interactive monthly GPU cost calculator.",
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

const specRows = [
  {
    spec: "Architecture",
    h100: "NVIDIA Hopper (TSMC 4N)",
    a100: "NVIDIA Ampere (TSMC 7nm)",
  },
  {
    spec: "VRAM Capacity & Type",
    h100: "80 GB HBM3",
    a100: "80 GB HBM2e or 40 GB HBM2e",
  },
  {
    spec: "Memory Bandwidth",
    h100: "3.35 TB/s (SXM5) · 2.0 TB/s (PCIe)",
    a100: "2.0 TB/s (80GB SXM4) · 1.55 TB/s (40GB)",
  },
  {
    spec: "FP8 Transformer Engine",
    h100: "Native FP8 Tensor Cores (up to ~3,958 TFLOPS sparse SXM)",
    a100: "No native FP8 hardware (FP16/BF16 Tensor Cores only)",
  },
  {
    spec: "Interconnect",
    h100: "4th-Gen NVLink 900 GB/s (SXM) · PCIe Gen5",
    a100: "3rd-Gen NVLink 600 GB/s (SXM) · PCIe Gen4",
  },
  {
    spec: "Typical TDP",
    h100: "700 W (SXM5) · 350 W (PCIe)",
    a100: "400 W (SXM4) · 250–300 W (PCIe)",
  },
  {
    spec: "Real-World Speedup & Cost-per-Token",
    h100: "Typically 2.0×–3.0× faster on FP8 LLM training and high-concurrency vLLM/TensorRT-LLM serving, often lowering cost per million tokens despite a higher hourly price.",
    a100: "Typically 35%–45% cheaper per GPU-hour on specialist clouds; strong value for memory-capacity-bound workloads, low-concurrency inference, and BF16/FP16 pipelines.",
  },
];

const faqs = [
  {
    q: "How much more expensive is an H100 than an A100 per hour in 2026?",
    a: "On specialist GPU clouds in our verified 2026 snapshot, H100 PCIe starts at $2.39/hr and H100 SXM starts at $2.69/hr, compared to $1.29/hr for A100 40GB and $1.39–$1.64/hr for A100 80GB. That puts H100 roughly 60%–85% higher per hour than A100 80GB on equivalent tiers.",
  },
  {
    q: "When is NVIDIA H100 cheaper than A100 in total cost?",
    a: "Whenever your workload leverages Hopper's native FP8 Transformer Engine or SXM5 memory bandwidth (3.35 TB/s vs 2.0 TB/s) to finish 2×–3× faster. For LLM pre-training, large-scale full fine-tuning, and high-batch production serving, H100 regularly achieves a lower total cost per training run or per million output tokens.",
  },
  {
    q: "When should I still choose NVIDIA A100 over H100?",
    a: "Choose A100 when your job is constrained by wall-clock uptime rather than peak FLOPS (for example, low-to-medium traffic inference endpoints that must stay online 24/7), when you need 80 GB VRAM on a strict monthly budget, or when running legacy FP16/BF16 and embedding workloads that do not use FP8.",
  },
  {
    q: "Is H100 PCIe worth it compared to A100 80GB SXM?",
    a: "Both share ~2.0 TB/s memory bandwidth, so for purely memory-bandwidth-bound decoding the gap is smaller than with H100 SXM. However, H100 PCIe still brings native FP8 compute and PCIe Gen5, making it a strong step up when priced near $2.39–$2.49/hr.",
  },
];

function PriceMiniTable({
  title,
  entries,
  gpuLink,
}: {
  title: string;
  entries: PricingIndexEntry[];
  gpuLink: string;
}) {
  return (
    <div className="flex flex-col border-y-2 border-[#202522] bg-[#f5f2e9]">
      <div className="flex items-center justify-between border-b border-[#202522] bg-[#faf7f0] px-4 py-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.08em]">{title}</h3>
        <Link
          href={gpuLink}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#5b2a68] underline underline-offset-4"
        >
          Full guide <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#bbb5a8] text-[10px] uppercase tracking-[0.11em] text-[#6a706a]">
              <th className="px-3 py-2.5 font-semibold">Provider</th>
              <th className="px-3 py-2.5 font-semibold">Variant</th>
              <th className="px-3 py-2.5 text-right font-semibold">$/hr</th>
              <th className="px-3 py-2.5 text-right font-semibold">720h/mo</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, idx) => (
              <tr
                key={`${entry.provider}-${entry.gpu}-${entry.vramGb}-${entry.product}`}
                className={`border-b border-[#bbb5a8] last:border-0 hover:bg-[#ebe6da] ${
                  idx === 0 ? "bg-[#f2efe5]" : ""
                }`}
              >
                <td className="px-3 py-3 text-sm">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold">{entry.provider}</span>
                    {entry.category === "hyperscaler" && (
                      <span className="border border-[#9a9385] bg-[#e5e0d4] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-[0.06em] text-[#4f5650]">
                        Ref
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#6a706a]">{entry.product}</div>
                </td>
                <td className="px-3 py-3 text-xs text-[#454b47]">
                  <div>{entry.gpu}</div>
                  <div className="text-[11px] text-[#70766f]">{entry.vramGb} GB</div>
                </td>
                <td className="px-3 py-3 text-right text-base font-semibold tabular-nums">
                  {formatPrice(entry.priceUsdPerGpuHour)}
                </td>
                <td className="px-3 py-3 text-right text-xs font-semibold tabular-nums text-[#454b47]">
                  {formatPrice(entry.priceUsdPerGpuHour * 720, 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function H100VsA100Page() {
  const h100Entries = getEntriesByGpuSlug("h100");
  const a100Entries = getEntriesByGpuSlug("a100");

  const cheapestH100 = h100Entries[0];
  const cheapestA100 = a100Entries[0];
  const cheapestA10080 = a100Entries.find((e) => e.vramGb === 80);
  const cheapestH100Sxm = h100Entries.find((e) => e.gpu.includes("SXM"));
  const cheapestA100Sxm = a100Entries.find(
    (e) => e.gpu.includes("SXM") && e.vramGb === 80
  );

  const sxmPremiumPct =
    cheapestH100Sxm && cheapestA100Sxm
      ? Math.round(
          ((cheapestH100Sxm.priceUsdPerGpuHour -
            cheapestA100Sxm.priceUsdPerGpuHour) /
            cheapestA100Sxm.priceUsdPerGpuHour) *
            100
        )
      : null;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        "@id": `${pageUrl}#dataset`,
        name: "2026 NVIDIA H100 vs A100 Cloud Pricing Comparison",
        description:
          "Verified 2026 on-demand cloud GPU pricing for NVIDIA H100 (80GB SXM/PCIe) and NVIDIA A100 (40GB/80GB) across specialist GPU clouds and hyperscaler reference baselines.",
        url: pageUrl,
        dateModified: PRICING_INDEX_AS_OF,
        creator: { "@type": "Organization", name: "ComputeHub", url: siteUrl },
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `${siteUrl}/data/gpu-cloud-pricing-index-2026.csv`,
          },
          {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: `${siteUrl}/data/gpu-cloud-pricing-index-2026.json`,
          },
        ],
      },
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
            name: "NVIDIA H100 vs A100",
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
              <span>Hardware Comparison · Snapshot {PRICING_INDEX_AS_OF}</span>
            </div>

            <div className="grid gap-8 pb-8 pt-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.65fr)] lg:items-end">
              <div>
                <p className="mb-3 font-[family-name:var(--font-index-sans)] text-sm font-medium text-[#5c625e]">
                  Hopper (80 GB HBM3) vs Ampere (40/80 GB HBM2e)
                </p>
                <h1 className="max-w-4xl font-[family-name:var(--font-index-display)] text-[clamp(2.7rem,5.8vw,5.4rem)] font-medium leading-[0.94] tracking-[-0.04em]">
                  NVIDIA H100 vs A100 Cloud Pricing (2026)
                </h1>
              </div>
              <p className="max-w-md border-t border-[#202522] pt-4 font-[family-name:var(--font-index-sans)] text-[15px] leading-6 text-[#454b47] lg:justify-self-end">
                Verified hourly cloud rates across specialist and hyperscaler providers, architecture benchmarks, and an interactive calculator to find the better throughput-per-dollar fit.
              </p>
            </div>

            {/* Key Summary Strip */}
            <div className="grid border-y border-[#202522] font-[family-name:var(--font-index-sans)] sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "Lowest H100 (80 GB)",
                  cheapestH100
                    ? `${formatPrice(cheapestH100.priceUsdPerGpuHour)}/hr (${cheapestH100.provider})`
                    : "—",
                ],
                [
                  "Lowest A100 (40 / 80 GB)",
                  cheapestA100 && cheapestA10080
                    ? `${formatPrice(cheapestA100.priceUsdPerGpuHour)} / ${formatPrice(
                        cheapestA10080.priceUsdPerGpuHour
                      )}/hr`
                    : "—",
                ],
                [
                  "SXM Hourly Premium",
                  sxmPremiumPct !== null
                    ? `+${sxmPremiumPct}% H100 SXM vs A100 SXM`
                    : "—",
                ],
                [
                  "Verified Records",
                  `${h100Entries.length} H100 · ${a100Entries.length} A100 listings`,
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

        {/* Verified 2026 Rates Side-by-Side */}
        <section className="px-5 py-10 md:px-10 md:py-12">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                  Verified 2026 cloud rates
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-[-0.015em]">
                  H100 vs A100 On-Demand Hourly &amp; Monthly Pricing
                </h2>
              </div>
              <Link
                href="/gpu-prices"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b2a68] underline underline-offset-4"
              >
                Check live availability <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <PriceMiniTable
                title={`NVIDIA H100 80 GB (${h100Entries.length} records)`}
                entries={h100Entries}
                gpuLink="/gpu-pricing/h100"
              />
              <PriceMiniTable
                title={`NVIDIA A100 40/80 GB (${a100Entries.length} records)`}
                entries={a100Entries}
                gpuLink="/gpu-pricing/a100"
              />
            </div>
          </div>
        </section>

        {/* Architecture & Specs Table */}
        <section className="border-y border-[#bbb5a8] bg-[#ece7dc] px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                Hardware &amp; throughput analysis
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-[-0.015em]">
                Hopper (H100) vs Ampere (A100) Architecture &amp; Specs
              </h2>
            </div>

            <div className="overflow-x-auto border-y-2 border-[#202522] bg-[#f5f2e9]">
              <table className="w-full min-w-[740px] border-collapse text-left">
                <caption className="sr-only">
                  Architectural and performance comparison between NVIDIA H100 and NVIDIA A100
                </caption>
                <thead>
                  <tr className="border-b border-[#202522] text-[11px] uppercase tracking-[0.11em]">
                    <th className="w-52 px-3 py-3 font-semibold">Specification</th>
                    <th className="px-3 py-3 font-semibold">NVIDIA H100 (80 GB)</th>
                    <th className="px-3 py-3 font-semibold">NVIDIA A100 (40 / 80 GB)</th>
                  </tr>
                </thead>
                <tbody>
                  {specRows.map((row) => (
                    <tr
                      key={row.spec}
                      className="border-b border-[#bbb5a8] align-top last:border-0 hover:bg-[#ebe6da]"
                    >
                      <td className="px-3 py-4 text-sm font-semibold text-[#202522]">
                        {row.spec}
                      </td>
                      <td className="px-3 py-4 text-sm leading-6 text-[#454b47]">
                        {row.h100}
                      </td>
                      <td className="px-3 py-4 text-sm leading-6 text-[#454b47]">
                        {row.a100}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Workload Recommendations */}
        <section className="px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                Workload recommendations
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.02em]">
                When A100 Wins on Budget vs. When H100 Wins on Throughput/$
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="border-2 border-[#202522] bg-[#faf7f0] p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#5b2a68]">
                  Lower Hourly Floor
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-index-display)] text-2xl leading-tight">
                  Choose NVIDIA A100 when…
                </h3>
                <ul className="mt-4 space-y-3 border-t border-[#bbb5a8] pt-4 text-sm leading-6 text-[#454b47]">
                  {[
                    "You run 24/7 low-to-medium concurrency inference where hourly wall-clock cost dominates total spend.",
                    "Your model needs 40–80 GB VRAM for BF16/FP16 fine-tuning or embeddings without FP8 quantization.",
                    "You want to stretch a fixed monthly budget across more independent dev/experiment nodes.",
                    "Your pipeline is CPU- or I/O-bound and cannot saturate Hopper's Transformer Engine.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5b2a68]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-2 border-[#202522] bg-[#faf7f0] p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#5b2a68]">
                  Lower Cost Per Token / Run
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-index-display)] text-2xl leading-tight">
                  Choose NVIDIA H100 when…
                </h3>
                <ul className="mt-4 space-y-3 border-t border-[#bbb5a8] pt-4 text-sm leading-6 text-[#454b47]">
                  {[
                    "You train or fine-tune 8B–70B+ Transformers using FP8 / Transformer Engine, cutting job runtime by 2×–3×.",
                    "You serve high-concurrency vLLM or TensorRT-LLM traffic where SXM5's 3.35 TB/s HBM3 bandwidth drives higher tokens/sec/$",
                    "You scale multi-GPU 8× SXM nodes where 900 GB/s NVLink reduces all-reduce communication overhead.",
                    "Time-to-result matters: finishing a 24-hour A100 training run in 9–11 hours on H100 often costs the same or less.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5b2a68]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Embedded Cost Calculator */}
        <section id="calculator" className="px-5 pb-12 md:px-10 md:pb-14">
          <div className="mx-auto max-w-7xl">
            <GpuCostCalculator defaultGpuSlug="h100" />
          </div>
        </section>

        {/* FAQs */}
        <section className="border-y border-[#bbb5a8] bg-[#ece7dc] px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-8 font-[family-name:var(--font-index-sans)] lg:grid-cols-[17rem_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                Comparison FAQ
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.02em]">
                H100 vs A100 Cost Questions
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

        {/* Cross-Links & CTA */}
        <section className="px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  eyebrow: "GPU Guide",
                  title: "NVIDIA H100 Pricing",
                  href: "/gpu-pricing/h100",
                },
                {
                  eyebrow: "GPU Guide",
                  title: "NVIDIA A100 Pricing",
                  href: "/gpu-pricing/a100",
                },
                {
                  eyebrow: "Cloud Comparison",
                  title: "RunPod vs Vast.ai",
                  href: "/compare/runpod-vs-vastai",
                },
                {
                  eyebrow: "Full Dataset",
                  title: "2026 GPU Pricing Index",
                  href: "/gpu-pricing",
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-between border border-[#202522] bg-[#faf7f0] p-4 transition-colors hover:bg-[#ece7dc]"
                >
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a706a]">
                      {link.eyebrow}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold group-hover:text-[#5b2a68]">
                      {link.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#6a706a] group-hover:translate-x-0.5 group-hover:text-[#5b2a68]" />
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 border-2 border-[#202522] bg-[#ece7dc] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-index-display)] text-2xl leading-tight">
                  Deploy H100 &amp; A100 instances across clouds with ComputeHub
                </h2>
                <p className="mt-1 text-sm text-[#4f5650]">
                  Self-host our open-source GPU control plane for free or inspect live RunPod &amp; Vast.ai pricing in real time.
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
