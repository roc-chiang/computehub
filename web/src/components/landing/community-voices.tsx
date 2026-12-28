import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const workflowNotes = [
    {
        id: "WF-01",
        role: "Independent LLM Fine-Tuner · RunPod + Vast.ai",
        workload: "QLoRA & 70B Evaluation Runs",
        note: "Switched between Vast.ai community 4090s for overnight ablations and RunPod secure H100s for final checkpoints without maintaining two separate provisioning scripts or paying a hosted wrapper fee.",
    },
    {
        id: "WF-02",
        role: "ComfyUI Studio Operator · Self-Hosted Docker",
        workload: "Batch Image & Video Pipelines",
        note: "Running ComputeHub in local Docker mode keeps provider API keys on our studio server while giving artists one place to spin up, WebSSH into, and shut down 48 GB A6000 pods between client batches.",
    },
    {
        id: "WF-03",
        role: "AI Startup DevOps · Cost Guardrails",
        workload: "Automated Spend Caps & Idle Shutdowns",
        note: "A single forgotten 8x GPU dev node used to burn through a weekend budget. Hard cost-limit rules and 30-minute idle shutdowns with Telegram alerts turned GPU spend into a bounded line item.",
    },
];

export function CommunityVoices() {
    return (
        <section id="community" className="border-t border-[#1A1F1C] bg-[#EAE5D8] py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-2xl space-y-3">
                        <div className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#B5381A]">
                            03 / REAL WORKFLOWS &amp; COMMUNITY NOTES
                        </div>
                        <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-[#1A1F1C] not-italic sm:text-4xl lg:text-[42px]">
                            How self-hosted teams run ComputeHub in practice.
                        </h2>
                    </div>

                    <Link
                        href="https://github.com/roc-chiang/computehub/discussions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-none border border-[#1A1F1C] bg-[#1A1F1C] px-5 font-mono text-xs font-medium uppercase tracking-[0.09em] text-[#F4F1E8] transition-colors hover:border-[#B5381A] hover:bg-[#B5381A]"
                    >
                        <span>Share your setup or review on GitHub Discussions</span>
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>

                {/* Editorial Ledger Grid (Non-Card, Hairline-Separated) */}
                <div className="grid grid-cols-1 divide-y divide-[#1A1F1C] border-y border-[#1A1F1C] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                    {workflowNotes.map((item) => (
                        <article
                            key={item.id}
                            className="flex flex-col justify-between gap-6 py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#545B56]">
                                    <span className="font-semibold text-[#B5381A]">{item.id}</span>
                                    <span>{item.workload}</span>
                                </div>
                                <p className="font-serif text-lg leading-[1.55] text-[#1A1F1C] not-italic">
                                    &ldquo;{item.note}&rdquo;
                                </p>
                            </div>

                            <div className="border-t border-[#CFC8B8] pt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#545B56]">
                                {item.role}
                            </div>
                        </article>
                    ))}
                </div>

                {/* Public Verification Footnote */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#545B56]">
                    <span>
                        Representative production workflows from self-hosted ComputeHub deployments.
                    </span>
                    <Link
                        href="https://github.com/roc-chiang/computehub/discussions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#1A1F1C] underline-offset-4 hover:text-[#B5381A] hover:underline"
                    >
                        Post a public, verifiable review on GitHub Discussions →
                    </Link>
                </div>
            </div>
        </section>
    );
}
