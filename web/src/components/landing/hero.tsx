import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CopyCommandButton } from "@/components/landing/copy-command-button";

const LOCAL_DOCKER_COMMAND = "docker compose -f docker-compose.local.yaml up --build";

export function Hero() {
    return (
        <section className="bg-[#F4F1E8] pt-28 pb-16 md:pt-36 md:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl space-y-8">
                    {/* Kicker */}
                    <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1A1F1C]">
                        <span
                            aria-hidden="true"
                            className="inline-block h-1.5 w-1.5 bg-[#B5381A]"
                        />
                        <span>OPEN-SOURCE GPU CONTROL PLANE · V0.9.0</span>
                    </div>

                    {/* Primary Headline (Upright Newsreader, Zero Italic) */}
                    <h1 className="font-serif text-[42px] font-normal leading-[1.04] tracking-[-0.025em] text-[#1A1F1C] not-italic sm:text-[58px] lg:text-[68px]">
                        Manage RunPod and Vast.ai from one self-hosted control plane.
                    </h1>

                    {/* Single Crisp Differentiator Sentence */}
                    <p className="max-w-3xl text-base leading-[1.68] text-[#545B56] sm:text-xl sm:leading-[1.6]">
                        Unlike cloud resellers or $49/mo SaaS dashboards, ComputeHub runs on your
                        own server with your own API keys—giving you cross-cloud price benchmarks
                        and automated cost-limit shutdowns with zero compute markup.
                    </p>

                    {/* Two Flat Mechanical CTAs */}
                    <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                        <Link
                            href="https://github.com/roc-chiang/computehub"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-none border border-[#1A1F1C] bg-[#1A1F1C] px-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#F4F1E8] transition-colors hover:border-[#B5381A] hover:bg-[#B5381A]"
                        >
                            <span>Self-Host Free on GitHub</span>
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>

                        <Link
                            href="/gpu-pricing"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-none border border-[#1A1F1C] bg-transparent px-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#1A1F1C] transition-colors hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
                        >
                            <span>Check 2026 GPU Pricing Index</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    {/* Copyable Single-Line Docker Compose Command Strip */}
                    <div className="max-w-2xl pt-2">
                        <div className="flex items-stretch border border-[#1A1F1C] bg-[#EAE5D8]">
                            <div className="flex min-w-0 flex-1 items-center overflow-x-auto px-4 py-3 font-mono text-xs text-[#1A1F1C] sm:text-[13px]">
                                <span className="mr-2.5 select-none text-[#B5381A]">$</span>
                                <code className="whitespace-nowrap">{LOCAL_DOCKER_COMMAND}</code>
                            </div>
                            <CopyCommandButton command={LOCAL_DOCKER_COMMAND} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
