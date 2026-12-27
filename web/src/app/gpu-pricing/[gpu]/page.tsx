import type { Metadata } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Github } from "lucide-react";

import { GpuCostCalculator } from "@/components/gpu-pricing/gpu-cost-calculator";
import { Footer } from "@/components/landing/footer";
import { LandingHeader } from "@/components/landing/header";
import {
  getCheapestByGpuSlug,
  getEntriesByGpuSlug,
  getGpuProfile,
  GPU_PROFILES,
  PRICING_INDEX_AS_OF,
} from "@/lib/gpu-pricing-index";

export const dynamic = "force-static";
export const dynamicParams = false;

const display = Newsreader({ subsets: ["latin"], variable: "--font-index-display" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-index-sans" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://computehub.pardpro.ca";

const formatPrice = (price: number, digits = 2) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(price);

export function generateStaticParams() {
  return GPU_PROFILES.map((profile) => ({ gpu: profile.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gpu: string }>;
}): Promise<Metadata> {
  const { gpu } = await params;
  const profile = getGpuProfile(gpu);
  if (!profile) {
    return {};
  }

  const cheapest = getCheapestByGpuSlug(profile.slug);
  const pageUrl = `${siteUrl}/gpu-pricing/${profile.slug}`;
  const dynamicDescription = cheapest
    ? `${profile.seoDescription} Verified rates start at ${formatPrice(cheapest.priceUsdPerGpuHour)}/GPU-hr on ${cheapest.provider}.`
    : profile.seoDescription;

  return {
    title: { absolute: profile.seoTitle },
    description: dynamicDescription,
    keywords: [
      `${profile.shortName.toLowerCase()} cloud pricing`,
      `${profile.shortName.toLowerCase()} price per hour`,
      `rent ${profile.shortName.toLowerCase()} gpu`,
      `${profile.name.toLowerCase()} server cost`,
      "gpu cloud pricing comparison",
      "gpu cost calculator",
    ],
    alternates: { canonical: pageUrl },
    openGraph: {
      title: profile.seoTitle,
      description: dynamicDescription,
      type: "article",
      url: pageUrl,
    },
  };
}

export default async function GpuPricingDetailPage({
  params,
}: {
  params: Promise<{ gpu: string }>;
}) {
  const { gpu } = await params;
  const profile = getGpuProfile(gpu);
  if (!profile) {
    notFound();
  }

  const entries = getEntriesByGpuSlug(profile.slug);
  const cheapest = entries[0];
  const highest = entries[entries.length - 1];
  const siblingProfiles = GPU_PROFILES.filter((p) => p.slug !== profile.slug);
  const pageUrl = `${siteUrl}/gpu-pricing/${profile.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        "@id": `${pageUrl}#dataset`,
        name: `2026 ${profile.name} Cloud Pricing Comparison`,
        description: profile.seoDescription,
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
          { "@type": "ListItem", position: 2, name: "2026 GPU Pricing Index", item: `${siteUrl}/gpu-pricing` },
          { "@type": "ListItem", position: 3, name: `${profile.name} Pricing`, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: profile.faqs.map((item) => ({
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
    <div className={`${display.variable} ${sans.variable} min-h-screen bg-[#f5f2e9] text-[#202522]`}>
      <LandingHeader />
      <main className="pt-16">
        <header className="border-b border-[#202522] px-5 pb-8 pt-10 md:px-10 md:pb-10 md:pt-14">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#bbb5a8] pb-3 font-[family-name:var(--font-index-sans)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c625e]">
              <Link
                href="/gpu-pricing"
                className="inline-flex items-center gap-1.5 text-[#202522] hover:text-[#5b2a68]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to 2026 GPU Pricing Index
              </Link>
              <span>Snapshot {PRICING_INDEX_AS_OF}</span>
            </div>

            <div className="grid gap-8 pb-8 pt-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.65fr)] lg:items-end">
              <div>
                <p className="mb-3 font-[family-name:var(--font-index-sans)] text-sm font-medium text-[#5c625e]">
                  {profile.architecture} · {profile.vram}
                </p>
                <h1 className="max-w-4xl font-[family-name:var(--font-index-display)] text-[clamp(2.7rem,5.8vw,5.2rem)] font-medium leading-[0.95] tracking-[-0.04em]">
                  {profile.name} Cloud Pricing
                </h1>
              </div>
              <p className="max-w-md border-t border-[#202522] pt-4 font-[family-name:var(--font-index-sans)] text-[15px] leading-6 text-[#454b47] lg:justify-self-end">
                {profile.summary}
              </p>
            </div>

            {/* Hardware & Price Strip */}
            <div className="grid border-y border-[#202522] font-[family-name:var(--font-index-sans)] sm:grid-cols-2 lg:grid-cols-5">
              {[
                ["Lowest Verified Rate", cheapest ? `${formatPrice(cheapest.priceUsdPerGpuHour)} / hr (${cheapest.provider})` : "—"],
                ["Price Spread", cheapest && highest ? `${formatPrice(cheapest.priceUsdPerGpuHour)} – ${formatPrice(highest.priceUsdPerGpuHour)}` : "—"],
                ["VRAM", profile.vram],
                ["Memory Bandwidth", profile.memoryBandwidth],
                ["Interconnect", profile.interconnect],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-[#bbb5a8] px-3 py-3 sm:px-4 lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#70766f]">
                    {label}
                  </div>
                  <div className="mt-1 text-sm font-semibold">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* Provider Comparison Table */}
        <section className="px-5 py-10 md:px-10 md:py-12">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-[-0.015em]">
                  {profile.name} Provider Price Comparison
                </h2>
                <p className="mt-1 text-sm text-[#626861]">
                  {entries.length} verified public on-demand listings sorted lowest to highest per GPU-hour.
                </p>
              </div>
              <Link
                href="/gpu-prices"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b2a68] underline underline-offset-4"
              >
                Check live availability <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto border-y-2 border-[#202522]">
              <table className="w-full min-w-[820px] border-collapse text-left">
                <caption className="sr-only">
                  {profile.name} cloud GPU hourly and monthly on-demand pricing
                </caption>
                <thead>
                  <tr className="border-b border-[#202522] text-[11px] uppercase tracking-[0.11em]">
                    <th className="px-3 py-3 font-semibold">Provider &amp; tier</th>
                    <th className="px-3 py-3 font-semibold">Variant / Product</th>
                    <th className="px-3 py-3 text-right font-semibold">USD / GPU-hr</th>
                    <th className="px-3 py-3 text-right font-semibold">24/7 Monthly (720h)</th>
                    <th className="px-3 py-3 font-semibold">Official source</th>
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
                      <td className="px-3 py-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold">{entry.provider}</span>
                          <span
                            className={`inline-block border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                              entry.category === "hyperscaler"
                                ? "border-[#9a9385] bg-[#e5e0d4] text-[#4f5650]"
                                : "border-[#5b2a68]/30 bg-[#5b2a68]/10 text-[#5b2a68]"
                            }`}
                          >
                            {entry.category === "hyperscaler" ? "Hyperscaler ref" : "Specialist"}
                          </span>
                          {idx === 0 && (
                            <span className="inline-block bg-[#202522] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#f5f2e9]">
                              Lowest
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-xs text-[#6a706a]">{entry.billing}</div>
                      </td>
                      <td className="px-3 py-4 text-sm">
                        <div className="font-medium">
                          {entry.gpu} <span className="text-xs text-[#6a706a]">{entry.vramGb} GB</span>
                        </div>
                        <div className="mt-0.5 text-xs text-[#5c625e]">{entry.product}</div>
                      </td>
                      <td className="px-3 py-4 text-right text-lg font-semibold tabular-nums">
                        {formatPrice(entry.priceUsdPerGpuHour)}
                      </td>
                      <td className="px-3 py-4 text-right text-sm font-semibold tabular-nums text-[#333a35]">
                        {formatPrice(entry.priceUsdPerGpuHour * 720, 0)}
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
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Pre-selected Cost Calculator */}
        <section className="px-5 pb-12 md:px-10">
          <div className="mx-auto max-w-7xl">
            <GpuCostCalculator defaultGpuSlug={profile.slug} />
          </div>
        </section>

        {/* Workload Recommendations */}
        <section className="border-y border-[#bbb5a8] bg-[#ece7dc] px-5 py-12 md:px-10">
          <div className="mx-auto grid max-w-7xl gap-8 font-[family-name:var(--font-index-sans)] lg:grid-cols-[17rem_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                Workload fit
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.02em]">
                Best Workloads for {profile.shortName}
              </h2>
            </div>
            <ul className="divide-y divide-[#bbb5a8] border-y border-[#202522]">
              {profile.typicalWorkloads.map((workload) => (
                <li key={workload} className="flex items-start gap-3 py-4 text-sm leading-6 text-[#333a35]">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5b2a68]" />
                  <span>{workload}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* GPU FAQs */}
        <section className="border-b border-[#bbb5a8] px-5 py-12 md:px-10">
          <div className="mx-auto grid max-w-7xl gap-8 font-[family-name:var(--font-index-sans)] lg:grid-cols-[17rem_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                {profile.shortName} FAQ
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.02em]">
                Common {profile.shortName} Pricing Questions
              </h2>
            </div>
            <div className="divide-y divide-[#bbb5a8] border-y border-[#202522]">
              {profile.faqs.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="text-base font-semibold text-[#202522]">{item.q}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#4f5650]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sibling GPU Cross-links */}
        <section className="px-5 py-12 md:px-10">
          <div className="mx-auto max-w-7xl font-[family-name:var(--font-index-sans)]">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a706a]">
                  Compare other GPUs
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-[-0.015em]">
                  More 2026 GPU Cloud Pricing Guides
                </h2>
              </div>
              <Link
                href="/gpu-pricing"
                className="text-xs font-semibold text-[#5b2a68] underline underline-offset-4"
              >
                View full 2026 index →
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {siblingProfiles.map((sibling) => {
                const siblingCheapest = getCheapestByGpuSlug(sibling.slug);
                return (
                  <Link
                    key={sibling.slug}
                    href={`/gpu-pricing/${sibling.slug}`}
                    className="group flex flex-col justify-between border border-[#202522] bg-[#faf7f0] p-4 transition-colors hover:bg-[#ece7dc]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold group-hover:text-[#5b2a68]">
                          {sibling.shortName}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#6a706a]">{sibling.vram}</div>
                      </div>
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6a706a] group-hover:translate-x-0.5 group-hover:text-[#5b2a68]" />
                    </div>
                    <div className="mt-4 border-t border-[#bbb5a8] pt-2.5 text-xs">
                      From{" "}
                      <span className="font-semibold tabular-nums">
                        {siblingCheapest ? formatPrice(siblingCheapest.priceUsdPerGpuHour) : "—"}
                      </span>
                      /hr
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Bottom Self-Host / Live Prices CTA */}
            <div className="mt-10 flex flex-col gap-4 border-2 border-[#202522] bg-[#ece7dc] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-index-display)] text-2xl leading-tight">
                  Deploy {profile.shortName} across clouds with ComputeHub
                </h3>
                <p className="mt-1 text-sm text-[#4f5650]">
                  Self-host our open-source GPU control plane for free or browse live RunPod &amp; Vast.ai offers right now.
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
                  Live GPU Prices
                </Link>
              </div>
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
