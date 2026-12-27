import type { Metadata } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, FileJson2 } from "lucide-react";

import { CitationCopyButton } from "@/components/gpu-pricing/citation-copy-button";
import { GpuCostCalculator } from "@/components/gpu-pricing/gpu-cost-calculator";
import { Footer } from "@/components/landing/footer";
import { LandingHeader } from "@/components/landing/header";
import {
  cheapestEntry,
  getCheapestByGpuSlug,
  getEntriesByGpuSlug,
  getGpuProfile,
  GPU_PRICING_INDEX,
  GPU_PROFILES,
  HYPERSCALER_PROVIDER_COUNT,
  PRICING_INDEX_AS_OF,
  PRICING_PROVIDERS,
  SPECIALIST_PROVIDER_COUNT,
} from "@/lib/gpu-pricing-index";

export const dynamic = "force-static";

const display = Newsreader({ subsets: ["latin"], variable: "--font-index-display" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-index-sans" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://computehub.pardpro.ca";
const pageUrl = `${siteUrl}/gpu-pricing`;
const citation = `ComputeHub. “2026 GPU Cloud Pricing Index.” Snapshot ${PRICING_INDEX_AS_OF}. ${pageUrl}`;

export const metadata: Metadata = {
  title: {
    absolute: "Cloud GPU Server Pricing & Quotes in Canada (2026): H200, H100, A100 $/hr | ComputeHub",
  },
  description:
    "Compare 2026 cloud GPU server pricing and hourly quotes (NVIDIA H200, H100, A100 40GB/80GB, L40S, RTX 4090, A6000) across RunPod, Lambda, Modal, CoreWeave, AWS, and GCP — with an interactive cost calculator and free CSV/JSON downloads.",
  keywords: [
    "gpu server pricing",
    "gpu server quote",
    "cloud gpu server pricing",
    "gpu server cost",
    "gpu price index",
    "nvidia h200 cloud pricing",
    "nvidia a100 vs h100 price",
    "gpu cloud cost calculator",
    "gpu cloud canada",
    "cloud gpu pricing comparison",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "2026 GPU Cloud Pricing Index & Cost Calculator: H200, H100, A100",
    description:
      "Compare verified on-demand cloud GPU pricing across 6 specialist and hyperscaler clouds with an interactive monthly cost calculator and CSV/JSON downloads.",
    type: "article",
    url: pageUrl,
  },
};

const pricingFaqs = [
  {
    q: "How much does a cloud GPU server cost per hour in 2026?",
    a: "On-demand cloud GPU pricing starts under $0.60/GPU-hour for 24 GB–48 GB workstation and consumer cards (RTX 3090, RTX A6000, RTX 4090), ranges from $1.29 to $2.99/GPU-hour for A100 and H100 instances on specialist clouds, and reaches $5.07–$11.06/GPU-hour on AWS and GCP hyperscaler on-demand baselines.",
  },
  {
    q: "How does NVIDIA A100 vs H100 vs H200 cloud pricing compare?",
    a: "NVIDIA A100 (40GB/80GB) instances generally cost 35%–45% less per hour than H100 80GB instances, making A100 strong for BF16 fine-tuning and steady inference. H200 SXM (141GB HBM3e) carries a ~30%–40% hourly premium over H100 SXM, but often lowers total cost for 70B+ models by fitting in fewer GPUs.",
  },
  {
    q: "Why are specialist GPU clouds so much cheaper than AWS and GCP on-demand?",
    a: "Specialist GPU clouds (RunPod, Lambda, Modal, CoreWeave) focus on bare-metal or containerized GPU density without bundling enterprise hyperscaler control planes, resulting in 50%–70% lower public on-demand hourly rates for H100, H200, and A100 GPUs.",
  },
  {
    q: "How can I get a multi-cloud GPU server quote or check live availability?",
    a: "Use the interactive GPU Cloud Cost Calculator on this page to model monthly spend across providers, or open ComputeHub's live GPU Prices dashboard (/gpu-prices) to filter real-time availability across RunPod and Vast.ai.",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(price);

const notes = [
  [
    "Scope",
    "Public on-demand compute prices, normalized to USD per GPU-hour across 4 specialist GPU clouds (RunPod, Lambda, Modal, CoreWeave) and 2 hyperscaler on-demand reference baselines (AWS EC2, GCP Compute Engine). Each GPU and memory configuration remains a separate record.",
  ],
  [
    "Specialist vs Hyperscaler",
    "Multi-GPU hyperscaler instances (such as AWS p5.48xlarge or GCP a3-highgpu-8g) are normalized to per-GPU-hour by dividing the published 8× node on-demand price by 8, and are labeled explicitly as hyperscaler reference baselines.",
  ],
  [
    "Not included",
    "Taxes, persistent storage, network egress, committed-use/reserved contracts, spot interruption risk, regional premiums, and live capacity.",
  ],
  [
    "Marketplace pricing",
    "Vast.ai is excluded from this fixed citation snapshot because its peer-to-peer marketplace rates fluctuate continuously; use the live GPU Prices tracker (/gpu-prices) for real-time Vast.ai offers.",
  ],
  [
    "Version policy",
    "This edition is fixed. New observations publish as a new dated edition instead of silently changing previously cited values.",
  ],
];

export default function GPUCloudPricingIndex() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        "@id": `${pageUrl}#dataset`,
        name: "2026 GPU Cloud Pricing Index",
        description:
          "Public on-demand cloud GPU server pricing normalized to USD per GPU-hour for NVIDIA H200, H100, A100, L40S, RTX A6000, RTX 4090, and RTX 3090 across specialist GPU clouds and hyperscaler reference baselines.",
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
          { "@type": "ListItem", position: 2, name: "2026 GPU Cloud Pricing Index", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: pricingFaqs.map((item) => ({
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

  const sortedEntries = [...GPU_PRICING_INDEX].sort(
    (a, b) => a.priceUsdPerGpuHour - b.priceUsdPerGpuHour
  );

  return (
    <div className={`${display.variable} ${sans.variable} min-h-screen bg-[#f5f2e9] text-[#202522]`}>
      <LandingHeader />
      <main className="pt-16">
        <header className="border-b border-[#202522] px-5 pb-8 pt-10 md:px-10 md:pb-10 md:pt-14">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#bbb5a8] pb-3 font-[family-name:var(--font-index-sans)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c625e]">
              <span>ComputeHub Research</span>
              <span>Index 02 / 2026</span>
            </div>

            <div className="grid gap-8 pb-9 pt-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.65fr)] lg:items-end">
              <div>
                <p className="mb-3 font-[family-name:var(--font-index-sans)] text-sm font-medium text-[#5c625e]">
                  Public cloud infrastructure reference
                </p>
                <h1 className="max-w-4xl font-[family-name:var(--font-index-display)] text-[clamp(3.1rem,6.6vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.045em]">
                  2026 GPU Cloud Pricing Index
                </h1>
              </div>
              <p className="max-w-md border-t border-[#202522] pt-4 font-[family-name:var(--font-index-sans)] text-[15px] leading-6 text-[#454b47] lg:justify-self-end">
                A fixed, citable benchmark comparing {SPECIALIST_PROVIDER_COUNT} specialist GPU clouds against {HYPERSCALER_PROVIDER_COUNT} hyperscaler on-demand baselines across {GPU_PRICING_INDEX.length} verified GPU records.
              </p>
            </div>

            <div className="grid border-y border-[#202522] font-[family-name:var(--font-index-sans)] sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
              {[
                ["Snapshot", "19 Oct 2026"],
                ["Unit", "USD / GPU-hour"],
                ["Providers", `${PRICING_PROVIDERS.length} (${SPECIALIST_PROVIDER_COUNT} specialist · ${HYPERSCALER_PROVIDER_COUNT} ref)`],
                ["Records", String(GPU_PRICING_INDEX.length)],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-[#bbb5a8] px-3 py-3 sm:px-4 lg:border-b-0 lg:border-r">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#70766f]">{label}</div>
                  <div className="mt-1 text-sm font-semibold">{value}</div>
                </div>
              ))}
              <div className="flex items-center gap-2 px-3 py-3 sm:col-span-2 sm:px-4 lg:col-span-1">
                <a
                  href="/data/gpu-cloud-pricing-index-2026.csv"
                  download
                  className="inline-flex min-h-10 items-center gap-2 border border-[#202522] bg-[#202522] px-3 text-xs font-semibold text-[#f5f2e9] transition-colors hover:bg-[#4b514d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" /> CSV
                </a>
                <a
                  href="/data/gpu-cloud-pricing-index-2026.json"
                  download
                  className="inline-flex min-h-10 items-center gap-2 border border-[#202522] px-3 text-xs font-semibold transition-colors hover:bg-[#e5e0d4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <FileJson2 className="h-3.5 w-3.5" /> JSON
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* GPU Family Dedicated Pages Directory */}
        <section className="border-b border-[#bbb5a8] bg-[#ece7dc] px-5 py-9 md:px-10">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                  Browse by GPU family
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-[-0.015em]">
                  Dedicated GPU Pricing &amp; Workload Guides
                </h2>
              </div>
              <p className="text-xs text-[#626861]">
                Select any GPU for full provider breakdowns, specs, and FAQs
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GPU_PROFILES.map((profile) => {
                const cheapest = getCheapestByGpuSlug(profile.slug);
                const count = getEntriesByGpuSlug(profile.slug).length;
                return (
                  <Link
                    key={profile.slug}
                    href={`/gpu-pricing/${profile.slug}`}
                    className="group flex flex-col justify-between border border-[#202522] bg-[#f5f2e9] p-4 transition-colors hover:bg-[#faf7f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a706a]">
                          {profile.architecture}
                        </span>
                        <h3 className="mt-0.5 text-base font-semibold text-[#202522] group-hover:text-[#5b2a68]">
                          {profile.name}
                        </h3>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#6a706a] transition-transform group-hover:translate-x-0.5 group-hover:text-[#5b2a68]" />
                    </div>

                    <div className="mt-4 flex items-baseline justify-between border-t border-[#bbb5a8] pt-3">
                      <div>
                        <span className="text-[11px] text-[#626861]">From </span>
                        <span className="text-base font-semibold tabular-nums">
                          {cheapest ? formatPrice(cheapest.priceUsdPerGpuHour) : "—"}
                        </span>
                        <span className="text-xs text-[#626861]">/hr</span>
                      </div>
                      <span className="text-xs text-[#626861]">
                        {profile.vram.split(" ")[0]} GB · {count} listings
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Comparison Guides Strip */}
            <div className="mt-8 border-t border-[#202522] pt-6">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                  Comparison Guides
                </p>
                <span className="text-xs text-[#626861]">
                  Head-to-head cloud &amp; hardware breakdowns
                </span>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <Link
                  href="/compare/runpod-vs-vastai"
                  className="group flex items-center justify-between gap-4 border border-[#202522] bg-[#faf7f0] p-4 transition-colors hover:bg-[#f5f2e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5b2a68]">
                      Provider Comparison
                    </span>
                    <h3 className="mt-0.5 text-base font-semibold text-[#202522] group-hover:text-[#5b2a68]">
                      RunPod vs Vast.ai (2026)
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#5c625e]">
                      Fixed Community/Secure Cloud rate cards vs. dynamic P2P marketplace pricing, reliability, and APIs.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#6a706a] transition-transform group-hover:translate-x-0.5 group-hover:text-[#5b2a68]" />
                </Link>
                <Link
                  href="/compare/h100-vs-a100"
                  className="group flex items-center justify-between gap-4 border border-[#202522] bg-[#faf7f0] p-4 transition-colors hover:bg-[#f5f2e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5b2a68]">
                      Hardware Comparison
                    </span>
                    <h3 className="mt-0.5 text-base font-semibold text-[#202522] group-hover:text-[#5b2a68]">
                      NVIDIA H100 vs A100 Pricing &amp; Performance
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#5c625e]">
                      Hopper 80GB HBM3 vs. Ampere 40/80GB HBM2e rates, FP8 Transformer Engine speedups, and monthly cost modeling.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#6a706a] transition-transform group-hover:translate-x-0.5 group-hover:text-[#5b2a68]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Cost Calculator */}
        <section id="calculator" className="px-5 py-10 md:px-10 md:py-12">
          <div className="mx-auto max-w-7xl">
            <GpuCostCalculator defaultGpuSlug="h100" />
          </div>
        </section>

        {/* Full Ranked Public Prices Table */}
        <section className="px-5 pb-12 pt-2 md:px-10 md:pb-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-4 flex flex-col gap-2 font-[family-name:var(--font-index-sans)] sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-[-0.015em]">Complete ranked public prices</h2>
                <p className="mt-1 text-sm text-[#626861]">
                  Lowest listed record: {cheapestEntry.provider} {cheapestEntry.gpu} at{" "}
                  {formatPrice(cheapestEntry.priceUsdPerGpuHour)}/GPU-hr. Click any GPU name for its dedicated guide.
                </p>
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.11em] text-[#70766f] md:hidden">
                Swipe for full record →
              </p>
            </div>

            <div className="overflow-x-auto border-y-2 border-[#202522]">
              <table className="w-full min-w-[920px] border-collapse font-[family-name:var(--font-index-sans)] text-left">
                <caption className="sr-only">Public on-demand GPU prices in US dollars per GPU-hour</caption>
                <thead>
                  <tr className="border-b border-[#202522] text-[11px] uppercase tracking-[0.11em]">
                    <th className="px-3 py-3 font-semibold">Rank</th>
                    <th className="px-3 py-3 text-right font-semibold">USD / GPU-hr</th>
                    <th className="px-3 py-3 font-semibold">GPU / memory</th>
                    <th className="px-3 py-3 font-semibold">Provider &amp; tier</th>
                    <th className="px-3 py-3 font-semibold">Product</th>
                    <th className="px-3 py-3 font-semibold">Official source</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedEntries.map((entry, index) => {
                    const hasProfile = Boolean(getGpuProfile(entry.gpuSlug));
                    return (
                      <tr
                        key={`${entry.provider}-${entry.gpu}-${entry.vramGb}-${entry.product}`}
                        className="border-b border-[#bbb5a8] last:border-0 hover:bg-[#ebe6da]"
                      >
                        <td className="px-3 py-4 text-xs tabular-nums text-[#70766f]">
                          {String(index + 1).padStart(2, "0")}
                        </td>
                        <td className="px-3 py-4 text-right text-lg font-semibold tabular-nums">
                          {formatPrice(entry.priceUsdPerGpuHour)}
                        </td>
                        <td className="px-3 py-4">
                          {hasProfile ? (
                            <Link
                              href={`/gpu-pricing/${entry.gpuSlug}`}
                              className="font-semibold text-[#202522] underline decoration-[#bbb5a8] underline-offset-4 hover:text-[#5b2a68] hover:decoration-[#5b2a68]"
                            >
                              {entry.gpu}
                            </Link>
                          ) : (
                            <span className="font-semibold">{entry.gpu}</span>
                          )}
                          <span className="ml-2 text-xs text-[#70766f]">{entry.vramGb} GB</span>
                        </td>
                        <td className="px-3 py-4 text-sm">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium">{entry.provider}</span>
                            <span
                              className={`inline-block border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                entry.category === "hyperscaler"
                                  ? "border-[#9a9385] bg-[#e5e0d4] text-[#4f5650]"
                                  : "border-[#5b2a68]/30 bg-[#5b2a68]/10 text-[#5b2a68]"
                              }`}
                            >
                              {entry.category === "hyperscaler" ? "Hyperscaler ref" : "Specialist"}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-4 text-sm text-[#4f5650]">
                          <div>{entry.product}</div>
                          <div className="mt-0.5 text-[11px] text-[#70766f]">{entry.billing}</div>
                        </td>
                        <td className="px-3 py-4 text-sm">
                          <a
                            href={entry.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#5b2a68] underline decoration-[#5b2a68]/30 underline-offset-4 hover:decoration-[#5b2a68]"
                          >
                            Source <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <div className="mt-1 text-[11px] text-[#70766f]">Checked {entry.sourceUpdated}</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 font-[family-name:var(--font-index-sans)] text-xs leading-5 text-[#626861]">
              Rankings compare published on-demand records, not equivalent cluster topologies. A100 40 GB and 80 GB entries and H100 PCIe vs SXM entries remain intentionally separate.
            </p>
          </div>
        </section>

        <section className="border-y border-[#bbb5a8] bg-[#ece7dc] px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[17rem_1fr]">
            <div>
              <p className="font-[family-name:var(--font-index-sans)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                Methodology notes
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-index-display)] text-4xl leading-none tracking-[-0.03em]">
                How to read this index
              </h2>
            </div>
            <ol className="border-t border-[#202522] font-[family-name:var(--font-index-sans)]">
              {notes.map(([title, copy], index) => (
                <li key={title} className="grid gap-2 border-b border-[#bbb5a8] py-4 sm:grid-cols-[2rem_10rem_1fr] sm:gap-4">
                  <span className="text-xs tabular-nums text-[#70766f]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="text-sm leading-6 text-[#4f5650]">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-[#bbb5a8] px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-8 font-[family-name:var(--font-index-sans)] lg:grid-cols-[17rem_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">Pricing FAQ</p>
              <h2 className="mt-3 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.02em]">
                GPU Server Cost &amp; Quote Questions
              </h2>
            </div>
            <div className="divide-y divide-[#bbb5a8] border-y border-[#202522]">
              {pricingFaqs.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="text-base font-semibold text-[#202522]">{item.q}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#4f5650]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-8 font-[family-name:var(--font-index-sans)] lg:grid-cols-[17rem_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">Recommended citation</p>
              <CitationCopyButton citation={citation} />
            </div>
            <div className="border-l-2 border-[#202522] pl-5 sm:pl-7">
              <blockquote className="max-w-3xl text-lg leading-8 text-[#333a35]">{citation}</blockquote>
              <p className="mt-5 text-sm leading-6 text-[#626861]">
                For live availability and real-time spot/community offers rather than a fixed citation, use the operational{" "}
                <Link href="/gpu-prices" className="font-semibold text-[#5b2a68] underline underline-offset-4">
                  Live GPU Prices Dashboard
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </main>
      <Footer />
    </div>
  );
}
