import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function About() {
    return (
        <section id="about" className="border-t border-[#1A1F1C] bg-[#EAE5D8] py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Left Column */}
                    <div className="space-y-4 lg:col-span-5">
                        <div className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#B5381A]">
                            05 / MAKER&apos;S NOTE
                        </div>
                        <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-[#1A1F1C] not-italic sm:text-4xl">
                            We do not sell compute. We do not lock you in.
                        </h2>
                        <div className="pt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#545B56]">
                            MAKER&apos;S NOTE · ROC-CHIANG
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-5 lg:col-span-7">
                        <p className="text-[15px] leading-[1.75] text-[#1A1F1C]">
                            ComputeHub was built by{" "}
                            <span className="font-semibold">roc-chiang</span> after running
                            training and inference workloads across fragmented GPU clouds and
                            getting burned by forgotten pods, opaque dashboards, and recurring
                            management markups.
                        </p>
                        <p className="text-[15px] leading-[1.75] text-[#545B56]">
                            Instead of launching another middleman SaaS that taxes your GPU hours,
                            ComputeHub is shipped as a self-hosted, MIT-licensed control plane.
                            Your provider accounts, your API keys, and your telemetry stay on your
                            own hardware — inspectable, forkable, and yours to operate for the long
                            term.
                        </p>

                        {/* Clean Ledger Links */}
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#CFC8B8] pt-5 font-mono text-xs">
                            <Link
                                href="https://github.com/roc-chiang/computehub"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-[#1A1F1C] underline-offset-4 hover:text-[#B5381A] hover:underline"
                            >
                                <span>github.com/roc-chiang/computehub</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                            <Link
                                href="https://x.com/rocchiang1"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#545B56] underline-offset-4 hover:text-[#1A1F1C] hover:underline"
                            >
                                <span>x.com/rocchiang1</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                            <Link
                                href="/compare/runpod-vs-vastai"
                                className="inline-flex items-center gap-1 text-[#545B56] underline-offset-4 hover:text-[#1A1F1C] hover:underline"
                            >
                                <span>RunPod vs Vast.ai →</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
