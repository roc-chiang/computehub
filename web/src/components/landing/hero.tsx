import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
    GPU_PROFILES,
    PRICING_INDEX_AS_OF,
    getCheapestByGpuSlug,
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

export function Hero() {
    const rateRows = FEATURED_SLUGS.map((slug) => {
        const profile = GPU_PROFILES.find((p) => p.slug === slug);
        const cheapest = getCheapestByGpuSlug(slug);
        if (!profile || !cheapest) return null;
        return {
            slug,
            shortName: profile.shortName,
            gpuLabel: cheapest.gpu,
            vramGb: cheapest.vramGb,
            priceUsdPerGpuHour: cheapest.priceUsdPerGpuHour,
            provider: cheapest.provider,
        };
    }).filter((row): row is NonNullable<typeof row> => row !== null);

    return (
        <section className="bg-[#F4F1E8] pt-24 pb-16 md:pt-28 md:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Top Hairline Metadata Bar */}
                <div className="mb-10 flex flex-wrap items-center justify-between gap-2 border-y border-[#1A1F1C] py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#545B56] md:mb-14">
                    <div className="flex items-center gap-2 text-[#1A1F1C]">
                        <span
                            aria-hidden="true"
                            className="inline-block h-1.5 w-1.5 bg-[#B5381A]"
                        />
                        <span>COMPUTEHUB CONTROL PLANE · V0.9.0</span>
                    </div>
                    <span>MIT OPEN SOURCE · SELF-HOSTED</span>
                </div>

                {/* Asymmetric 12-Column Broadsheet Grid */}
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
                    {/* Left Column (7 cols) */}
                    <div className="space-y-7 lg:col-span-7">
                        <h1 className="font-serif text-[40px] font-normal leading-[1.04] tracking-[-0.025em] text-[#1A1F1C] not-italic sm:text-[54px] lg:text-[64px]">
                            One control plane for every cloud GPU you rent.
                        </h1>

                        <p className="max-w-xl text-base leading-[1.65] text-[#545B56] sm:text-lg">
                            Unify RunPod and Vast.ai deployments behind a single self-hosted
                            dashboard, enforce hard cost-limit shutdowns, and benchmark 2026 GPU
                            rates directly from your own server.
                        </p>

                        {/* Flat Mechanical CTAs */}
                        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                            <Link
                                href="https://github.com/roc-chiang/computehub"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 items-center justify-center gap-2 rounded-none border border-[#1A1F1C] bg-[#1A1F1C] px-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#F4F1E8] transition-colors hover:border-[#B5381A] hover:bg-[#B5381A]"
                            >
                                <span>Self-Host on GitHub</span>
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>

                            <Link
                                href="/gpu-pricing"
                                className="inline-flex h-12 items-center justify-center gap-2 rounded-none border border-[#1A1F1C] bg-transparent px-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#1A1F1C] transition-colors hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
                            >
                                <span>Open 2026 Pricing Index</span>
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>

                        {/* Terminal Command Strip */}
                        <div className="max-w-xl pt-2">
                            <div className="overflow-x-auto border border-[#CFC8B8] bg-[#EAE5D8] px-4 py-3 font-mono text-xs text-[#1A1F1C] sm:text-[13px]">
                                <span className="mr-2 select-none text-[#B5381A]">$</span>
                                <span>docker compose -f docker-compose.local.yaml up --build</span>
                            </div>
                            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#545B56]">
                                Zero third-party auth required · Local mode included
                            </p>
                        </div>
                    </div>

                    {/* Right Column (5 cols): Verified 2026 GPU Rate Sheet */}
                    <div className="lg:col-span-5">
                        <div className="border border-[#1A1F1C] bg-[#FAF7F0]">
                            {/* Ledger Header */}
                            <div className="flex items-center justify-between border-b border-[#1A1F1C] bg-[#EAE5D8] px-4 py-3">
                                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1A1F1C]">
                                    2026 Verified GPU Rate Sheet
                                </span>
                                <span className="font-mono text-[11px] text-[#545B56]">
                                    {PRICING_INDEX_AS_OF}
                                </span>
                            </div>

                            {/* Column Headers */}
                            <div className="grid grid-cols-[1.35fr_0.65fr_1fr] border-b border-[#CFC8B8] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#545B56]">
                                <span>Accelerator</span>
                                <span>VRAM</span>
                                <span className="text-right">Lowest USD/hr</span>
                            </div>

                            {/* Rate Rows */}
                            <div className="divide-y divide-[#CFC8B8]">
                                {rateRows.map((row) => (
                                    <Link
                                        key={row.slug}
                                        href={`/gpu-pricing/${row.slug}`}
                                        className="group grid grid-cols-[1.35fr_0.65fr_1fr] items-center px-4 py-3 transition-colors hover:bg-[#EAE5D8]"
                                    >
                                        <div className="min-w-0 pr-2">
                                            <div className="truncate font-sans text-sm font-semibold text-[#1A1F1C] group-hover:text-[#B5381A]">
                                                {row.gpuLabel}
                                            </div>
                                            <div className="font-mono text-[11px] text-[#545B56]">
                                                {row.provider}
                                            </div>
                                        </div>

                                        <div className="font-mono text-xs text-[#545B56]">
                                            {row.vramGb} GB
                                        </div>

                                        <div className="text-right font-mono text-sm font-semibold text-[#1A1F1C]">
                                            ${row.priceUsdPerGpuHour.toFixed(2)}
                                            <span className="text-[11px] font-normal text-[#545B56]">
                                                /hr
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Ledger Footer Links */}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1A1F1C] bg-[#EAE5D8]/70 px-4 py-3 font-mono text-[11px]">
                                <Link
                                    href="/gpu-pricing"
                                    className="font-medium text-[#1A1F1C] underline-offset-4 hover:text-[#B5381A] hover:underline"
                                >
                                    Full 2026 Index →
                                </Link>
                                <Link
                                    href="/compare/h100-vs-a100"
                                    className="text-[#545B56] underline-offset-4 hover:text-[#1A1F1C] hover:underline"
                                >
                                    H100 vs A100 →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
