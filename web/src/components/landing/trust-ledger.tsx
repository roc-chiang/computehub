import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
    GPU_PROFILES,
    PRICING_INDEX_AS_OF,
    getEntriesByGpuSlug,
    type GpuProfileSlug,
} from "@/lib/gpu-pricing-index";

const FEATURED_SLUGS: GpuProfileSlug[] = [
    "h200",
    "h100",
    "a100",
    "l40s",
    "rtx-a6000",
    "rtx-4090",
];

export function TrustLedger() {
    const rateRows = FEATURED_SLUGS.map((slug) => {
        const profile = GPU_PROFILES.find((p) => p.slug === slug);
        const entries = getEntriesByGpuSlug(slug);
        const specialist = entries.find((e) => e.category === "specialist");
        const hyperscaler = entries.find((e) => e.category === "hyperscaler");
        if (!profile || !specialist) return null;

        const savingsPct =
            hyperscaler && hyperscaler.priceUsdPerGpuHour > specialist.priceUsdPerGpuHour
                ? Math.round(
                      ((hyperscaler.priceUsdPerGpuHour - specialist.priceUsdPerGpuHour) /
                          hyperscaler.priceUsdPerGpuHour) *
                          100
                  )
                : null;

        return {
            slug,
            gpuLabel: specialist.gpu,
            vramGb: specialist.vramGb,
            specialistPrice: specialist.priceUsdPerGpuHour,
            specialistProvider: specialist.provider,
            hyperscalerPrice: hyperscaler?.priceUsdPerGpuHour ?? null,
            hyperscalerProvider: hyperscaler?.provider.replace(" Reference", "") ?? null,
            savingsPct,
        };
    }).filter((row): row is NonNullable<typeof row> => row !== null);

    return (
        <section id="rate-ledger" className="bg-[#F4F1E8] py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-2xl space-y-3">
                        <div className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#B5381A]">
                            01 / VERIFIED 2026 GPU RATE LEDGER
                        </div>
                        <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-[#1A1F1C] not-italic sm:text-4xl lg:text-[42px]">
                            Published provider rates, audited side by side.
                        </h2>
                        <p className="text-[15px] leading-[1.65] text-[#545B56]">
                            No promotional teaser tiers and no hidden brokerage spread. Every row
                            below links directly to verified 2026 specialist and hyperscaler rate
                            sheets.
                        </p>
                    </div>

                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#545B56]">
                        INDEX UPDATED {PRICING_INDEX_AS_OF}
                    </div>
                </div>

                {/* Full-Width Broadsheet Rate Sheet */}
                <div className="border border-[#1A1F1C] bg-[#FAF7F0]">
                    {/* Table Header */}
                    <div className="hidden grid-cols-[1.4fr_0.6fr_1.15fr_1.25fr_0.8fr] border-b border-[#1A1F1C] bg-[#EAE5D8] px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1A1F1C] md:grid">
                        <span>Accelerator</span>
                        <span>VRAM</span>
                        <span>Lowest Specialist</span>
                        <span>Hyperscaler Ref.</span>
                        <span className="text-right">Spread</span>
                    </div>

                    {/* Rows */}
                    <div className="divide-y divide-[#CFC8B8]">
                        {rateRows.map((row) => (
                            <Link
                                key={row.slug}
                                href={`/gpu-pricing/${row.slug}`}
                                className="group grid grid-cols-1 gap-3 px-5 py-4 transition-colors hover:bg-[#EAE5D8] md:grid-cols-[1.4fr_0.6fr_1.15fr_1.25fr_0.8fr] md:items-center md:gap-4"
                            >
                                {/* Accelerator */}
                                <div className="flex items-baseline justify-between md:block">
                                    <div className="font-sans text-sm font-semibold text-[#1A1F1C] group-hover:text-[#B5381A]">
                                        {row.gpuLabel}
                                    </div>
                                    <div className="font-mono text-[11px] text-[#545B56] md:hidden">
                                        {row.vramGb} GB VRAM
                                    </div>
                                </div>

                                {/* VRAM (desktop) */}
                                <div className="hidden font-mono text-xs text-[#545B56] md:block">
                                    {row.vramGb} GB
                                </div>

                                {/* Lowest Specialist */}
                                <div className="flex items-baseline justify-between md:block">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#545B56] md:hidden">
                                        Specialist
                                    </span>
                                    <div>
                                        <span className="font-mono text-sm font-semibold text-[#1A1F1C]">
                                            ${row.specialistPrice.toFixed(2)}/hr
                                        </span>
                                        <span className="ml-2 font-mono text-[11px] text-[#545B56]">
                                            {row.specialistProvider}
                                        </span>
                                    </div>
                                </div>

                                {/* Hyperscaler Reference */}
                                <div className="flex items-baseline justify-between md:block">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#545B56] md:hidden">
                                        Hyperscaler
                                    </span>
                                    {row.hyperscalerPrice !== null ? (
                                        <div>
                                            <span className="font-mono text-sm text-[#545B56]">
                                                ${row.hyperscalerPrice.toFixed(2)}/hr
                                            </span>
                                            <span className="ml-2 font-mono text-[11px] text-[#545B56]">
                                                {row.hyperscalerProvider}
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="font-mono text-xs text-[#545B56]">
                                            Specialist-only tier
                                        </span>
                                    )}
                                </div>

                                {/* Spread / Savings */}
                                <div className="flex items-center justify-between md:justify-end">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#545B56] md:hidden">
                                        Spread
                                    </span>
                                    {row.savingsPct !== null ? (
                                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#B5381A]">
                                            -{row.savingsPct}% vs cloud
                                        </span>
                                    ) : (
                                        <span className="font-mono text-xs text-[#545B56]">
                                            Direct →
                                        </span>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Ledger Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1A1F1C] bg-[#EAE5D8]/75 px-5 py-3.5 font-mono text-xs">
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            <Link
                                href="/gpu-pricing"
                                className="inline-flex items-center gap-1.5 font-medium text-[#1A1F1C] underline-offset-4 hover:text-[#B5381A] hover:underline"
                            >
                                <span>Open Full 2026 GPU Pricing Index</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            <Link
                                href="/compare/h100-vs-a100"
                                className="text-[#545B56] underline-offset-4 hover:text-[#1A1F1C] hover:underline"
                            >
                                H100 vs A100 Benchmark →
                            </Link>
                            <Link
                                href="/compare/runpod-vs-vastai"
                                className="text-[#545B56] underline-offset-4 hover:text-[#1A1F1C] hover:underline"
                            >
                                RunPod vs Vast.ai →
                            </Link>
                        </div>

                        <span className="text-[11px] uppercase tracking-[0.1em] text-[#545B56]">
                            ZERO COMPUTE MARKUP · DIRECT PROVIDER BILLING
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
