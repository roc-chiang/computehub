import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const coreFeatures = [
    "Multi-provider RunPod & Vast.ai instance management",
    "Live GPU price comparison & 2026 Pricing Index",
    "Organizations, projects & reusable deployment templates",
    "Direct SSH access & local auth mode (zero third-party auth)",
    "100% MIT open-source codebase, self-hosted via Docker",
];

const proFeatures = [
    "Everything in Core, unlocked via a single local license key",
    "IF-THEN automation engine with auto-restart & health checks",
    "Hard cost-limit auto-shutdown guardrails",
    "Email, Telegram & Webhook incident alerts",
    "Advanced telemetry, built-in WebSSH & batch operations",
    "Lifetime updates with zero recurring subscription fees",
];

export function Pricing() {
    return (
        <section id="pricing" className="border-t border-[#1A1F1C] bg-[#F4F1E8] py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-12 max-w-2xl space-y-4">
                    <div className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#B5381A]">
                        04 / LICENSING
                    </div>
                    <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-[#1A1F1C] not-italic sm:text-4xl lg:text-[42px]">
                        Free open-source core. Optional lifetime Pro.
                    </h2>
                    <p className="text-[15px] leading-[1.65] text-[#545B56]">
                        Self-host the full open-source control plane forever at zero cost. Add a
                        one-time Pro license key only when you want automated guardrails and
                        alerting.
                    </p>
                </div>

                {/* 2-Column Ledger Grid */}
                <div className="grid grid-cols-1 divide-y divide-[#1A1F1C] border-y-2 border-[#1A1F1C] md:grid-cols-2 md:divide-x md:divide-y-0">
                    {/* Left: Core (MIT Open Source) */}
                    <div className="flex flex-col justify-between bg-[#F4F1E8] py-10 md:pr-10 lg:pr-14">
                        <div className="space-y-6">
                            <div className="flex items-baseline justify-between border-b border-[#CFC8B8] pb-5">
                                <div>
                                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#545B56]">
                                        MIT OPEN SOURCE
                                    </div>
                                    <h3 className="mt-1 font-serif text-2xl font-normal text-[#1A1F1C] not-italic">
                                        Core
                                    </h3>
                                </div>
                                <div className="text-right">
                                    <div className="font-mono text-4xl font-semibold tracking-tight text-[#1A1F1C]">
                                        $0
                                    </div>
                                    <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#545B56]">
                                        forever
                                    </div>
                                </div>
                            </div>

                            <ul className="space-y-3 text-sm leading-relaxed text-[#1A1F1C]">
                                {coreFeatures.map((item) => (
                                    <li key={item} className="flex items-start gap-3">
                                        <span
                                            aria-hidden="true"
                                            className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 bg-[#1A1F1C]"
                                        />
                                        <span className="text-[#545B56]">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-10 pt-4">
                            <Link
                                href="https://github.com/roc-chiang/computehub"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-none border border-[#1A1F1C] bg-transparent px-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#1A1F1C] transition-colors hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
                            >
                                <span>Self-Host Core on GitHub</span>
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Right: Pro (Lifetime License) */}
                    <div className="flex flex-col justify-between bg-[#FAF7F0] py-10 md:pl-10 lg:pl-14">
                        <div className="space-y-6">
                            <div className="flex items-baseline justify-between border-b border-[#CFC8B8] pb-5">
                                <div>
                                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B5381A]">
                                        LIFETIME LICENSE
                                    </div>
                                    <h3 className="mt-1 font-serif text-2xl font-normal text-[#1A1F1C] not-italic">
                                        Pro
                                    </h3>
                                </div>
                                <div className="text-right">
                                    <div className="font-mono text-4xl font-semibold tracking-tight text-[#1A1F1C]">
                                        $49
                                    </div>
                                    <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#545B56]">
                                        one-time payment
                                    </div>
                                </div>
                            </div>

                            <ul className="space-y-3 text-sm leading-relaxed text-[#1A1F1C]">
                                {proFeatures.map((item) => (
                                    <li key={item} className="flex items-start gap-3">
                                        <span
                                            aria-hidden="true"
                                            className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 bg-[#B5381A]"
                                        />
                                        <span className="text-[#1A1F1C]">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-10 pt-4">
                            <Link
                                href="https://gumroad.com/l/computehub-pro"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-none border border-[#1A1F1C] bg-[#1A1F1C] px-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#F4F1E8] transition-colors hover:border-[#B5381A] hover:bg-[#B5381A]"
                            >
                                <span>Buy Lifetime Pro License</span>
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Plain Link */}
                <div className="mt-8">
                    <Link
                        href="/pricing"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#1A1F1C] underline-offset-4 hover:text-[#B5381A] hover:underline"
                    >
                        <span>Read full feature matrix &amp; FAQ →</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
