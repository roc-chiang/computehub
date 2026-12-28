"use client";

import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import Link from "next/link";
import { LandingHeader } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const plans = [
    {
        code: "PLAN 01 / MIT OPEN SOURCE",
        name: "Core",
        price: "$0",
        period: "Forever",
        description: "Self-hosted on your own server with full source access.",
        features: [
            "Multi-provider management (RunPod, Vast.ai, Local)",
            "Unified deployment dashboard & lifecycle controls",
            "Live price comparison & 2026 GPU Pricing Index",
            "Organizations, projects & member roles",
            "Base deployment templates (PyTorch, Jupyter, Custom Docker)",
            "SSH access & cost tracking",
            "Zero-friction Local Auth mode (no Clerk required)",
            "Community support via GitHub Issues",
        ],
        cta: "Self-Host Free on GitHub",
        ctaLink: "https://github.com/roc-chiang/computehub",
        primary: false,
    },
    {
        code: "PLAN 02 / ONE-TIME LICENSE",
        name: "Pro",
        price: "$49",
        period: "One-time payment",
        description: "Lifetime unlock for automation guardrails and multi-channel alerts.",
        features: [
            "Everything in Core, plus:",
            "Automation engine with IF-THEN rules",
            "Health checks & auto-restart on instance failure",
            "Hard cost-limit auto-shutdown protection",
            "Email, Telegram Bot & SSRF-hardened Webhook alerts",
            "Advanced GPU/CPU/RAM telemetry & WebSSH terminal",
            "Batch instance operations",
            "Advanced templates (ComfyUI, SD WebUI, Llama) + email support",
        ],
        cta: "Buy Pro License — $49",
        ctaLink: "https://gumroad.com/l/computehub-pro",
        primary: true,
    },
];

const featureComparison = [
    {
        category: "Core Management",
        features: [
            { name: "Multi-provider support (RunPod, Vast.ai)", free: true, pro: true },
            { name: "Deployment dashboard & SSH access", free: true, pro: true },
            { name: "Cross-cloud price comparison", free: true, pro: true },
            { name: "Organizations & project isolation", free: true, pro: true },
            { name: "Zero-friction Local Auth mode", free: true, pro: true },
            { name: "Base deployment templates", free: true, pro: true },
        ],
    },
    {
        category: "Automation & Cost Guardrails",
        features: [
            { name: "Health checks & auto-restart on failure", free: false, pro: true },
            { name: "Cost-limit auto-shutdown", free: false, pro: true },
            { name: "IF-THEN automation rule engine", free: false, pro: true },
        ],
    },
    {
        category: "Notifications",
        features: [
            { name: "Email notifications", free: false, pro: true },
            { name: "Telegram Bot notifications", free: false, pro: true },
            { name: "Webhook integration", free: false, pro: true },
        ],
    },
    {
        category: "Operations & Support",
        features: [
            { name: "Advanced telemetry & WebSSH terminal", free: false, pro: true },
            { name: "Batch instance operations", free: false, pro: true },
            { name: "Advanced templates (ComfyUI, SD, Llama)", free: false, pro: true },
            { name: "Community support (GitHub Issues)", free: true, pro: true },
            { name: "Direct email support", free: false, pro: true },
        ],
    },
];

const faqs = [
    {
        question: "Is ComputeHub really free?",
        answer:
            "Yes. ComputeHub's core platform is open-source under the MIT License and free forever. You self-host it on your own machine with zero compute markup. Pro is an optional one-time $49 license for automation and alerting.",
    },
    {
        question: "What is the difference between Core and Pro?",
        answer:
            "Core covers multi-provider deployment, price comparison, organizations, projects, and SSH access. Pro unlocks the automation engine (auto-restart, cost-limit auto-shutdown, IF-THEN rules), Email/Telegram/Webhook notifications, batch operations, and advanced templates.",
    },
    {
        question: "Is this a recurring subscription?",
        answer:
            "No. Pro is a single $49 one-time payment for lifetime access and all future Pro updates. No monthly seat fees, no usage-based markup.",
    },
    {
        question: "How do I activate Pro features after purchasing?",
        answer:
            "Gumroad emails your unique license key immediately after checkout. Open your self-hosted ComputeHub dashboard, go to Settings → License, paste the key, and click Activate. Pro features unlock immediately.",
    },
    {
        question: "Can I inspect the code before buying?",
        answer:
            "Yes. The entire codebase is public on GitHub under the MIT License, including the automation and licensing modules, so you can review everything and run it locally with Docker before deciding.",
    },
    {
        question: "Do you offer refunds?",
        answer:
            "Pro licenses are sold 'as is' without an enterprise SLA. If ComputeHub Pro does not work for your workflow within 14 days of purchase, reach out via our Contact page for a refund.",
    },
];

export default function PricingPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[#F4F1E8] text-[#1A1F1C]">
            <LandingHeader />

            <main className="flex-1 pt-16">
                {/* Header Section */}
                <section className="border-b border-[#1A1F1C] py-16 md:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl space-y-5">
                            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#545B56]">
                                LICENSING · NO SUBSCRIPTION · NO COMPUTE MARKUP
                            </p>
                            <h1 className="font-serif text-[40px] font-normal leading-[1.06] tracking-[-0.025em] text-[#1A1F1C] not-italic sm:text-[54px]">
                                Free open-source core. Optional $49 lifetime Pro.
                            </h1>
                            <p className="text-base leading-[1.68] text-[#545B56] sm:text-lg">
                                Self-host ComputeHub on your own infrastructure at zero cost. Pay once only if you want automated cost guardrails, auto-restart, and multi-channel notifications.
                            </p>
                        </div>

                        <div className="mt-8 border border-[#CFC8B8] bg-[#EAE5D8] px-5 py-4 text-sm leading-relaxed text-[#1A1F1C]">
                            <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#B5381A]">
                                100% Self-Hosted:
                            </span>{" "}
                            You pay RunPod or Vast.ai directly using your own API keys. ComputeHub never adds a percentage fee to your GPU bill.
                        </div>
                    </div>
                </section>

                {/* Two-Column Plan Ledger */}
                <section className="py-16 md:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 border-y-2 border-[#1A1F1C] md:grid-cols-2">
                            {plans.map((plan, index) => (
                                <div
                                    key={plan.name}
                                    className={`flex flex-col justify-between p-8 md:p-10 ${
                                        index === 0
                                            ? "border-b border-[#1A1F1C] bg-[#F4F1E8] md:border-b-0 md:border-r"
                                            : "bg-[#EAE5D8]"
                                    }`}
                                >
                                    <div>
                                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#545B56]">
                                            {plan.code}
                                        </p>
                                        <h2 className="mt-2 font-serif text-3xl font-normal text-[#1A1F1C] not-italic">
                                            {plan.name}
                                        </h2>
                                        <div className="mt-5 flex items-baseline gap-2.5 border-b border-[#CFC8B8] pb-5">
                                            <span className="font-mono text-4xl font-semibold tracking-tight text-[#1A1F1C] tabular-nums sm:text-5xl">
                                                {plan.price}
                                            </span>
                                            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#545B56]">
                                                / {plan.period}
                                            </span>
                                        </div>
                                        <p className="mt-4 text-sm leading-relaxed text-[#545B56]">
                                            {plan.description}
                                        </p>

                                        <ul className="mt-6 space-y-3">
                                            {plan.features.map((feature, i) => (
                                                <li key={i} className="flex items-start gap-2.5 text-sm text-[#1A1F1C]">
                                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B5381A]" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-10 pt-4">
                                        <Link
                                            href={plan.ctaLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-none border border-[#1A1F1C] px-5 font-mono text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
                                                plan.primary
                                                    ? "bg-[#1A1F1C] text-[#F4F1E8] hover:border-[#B5381A] hover:bg-[#B5381A]"
                                                    : "bg-transparent text-[#1A1F1C] hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
                                            }`}
                                        >
                                            <span>{plan.cta}</span>
                                            <ArrowUpRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Feature Comparison Matrix */}
                <section className="border-t border-[#CFC8B8] py-16 md:py-20">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-10">
                            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#545B56]">
                                FEATURE MATRIX
                            </p>
                            <h2 className="mt-2 font-serif text-3xl font-normal text-[#1A1F1C] not-italic sm:text-4xl">
                                Core vs. Pro Comparison
                            </h2>
                        </div>

                        <div className="border-y-2 border-[#1A1F1C] bg-[#FAF7F0]">
                            <div className="grid grid-cols-[minmax(0,1fr)_88px_88px] border-b border-[#1A1F1C] bg-[#EAE5D8] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1A1F1C] sm:grid-cols-[minmax(0,1fr)_120px_120px] sm:px-6">
                                <span>Capability</span>
                                <span className="text-center">Core ($0)</span>
                                <span className="text-center">Pro ($49)</span>
                            </div>

                            {featureComparison.map((group) => (
                                <div key={group.category}>
                                    <div className="border-b border-[#CFC8B8] bg-[#F4F1E8] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B5381A] sm:px-6">
                                        {group.category}
                                    </div>
                                    {group.features.map((feature) => (
                                        <div
                                            key={feature.name}
                                            className="grid grid-cols-[minmax(0,1fr)_88px_88px] items-center border-b border-[#CFC8B8] px-4 py-3.5 text-sm last:border-b-0 sm:grid-cols-[minmax(0,1fr)_120px_120px] sm:px-6"
                                        >
                                            <span className="pr-4 text-[#1A1F1C]">{feature.name}</span>
                                            <span className="flex justify-center">
                                                {feature.free ? (
                                                    <Check className="h-4 w-4 text-[#1A1F1C]" aria-label="Included in Core" />
                                                ) : (
                                                    <Minus className="h-4 w-4 text-[#A7A193]" aria-label="Not included in Core" />
                                                )}
                                            </span>
                                            <span className="flex justify-center">
                                                {feature.pro ? (
                                                    <Check className="h-4 w-4 text-[#B5381A]" aria-label="Included in Pro" />
                                                ) : (
                                                    <Minus className="h-4 w-4 text-[#A7A193]" aria-label="Not included in Pro" />
                                                )}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="border-t border-[#CFC8B8] bg-[#EAE5D8] py-16 md:py-20">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-10">
                            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#545B56]">
                                QUESTIONS &amp; ANSWERS
                            </p>
                            <h2 className="mt-2 font-serif text-3xl font-normal text-[#1A1F1C] not-italic sm:text-4xl">
                                Frequently Asked Questions
                            </h2>
                        </div>

                        <Accordion type="single" collapsible className="w-full border-t border-[#1A1F1C]">
                            {faqs.map((faq, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="border-b border-[#CFC8B8]"
                                >
                                    <AccordionTrigger className="py-5 text-left font-sans text-base font-medium text-[#1A1F1C] hover:text-[#B5381A] hover:no-underline">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-5 text-sm leading-relaxed text-[#545B56]">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>

                        {/* Bottom CTA */}
                        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[#1A1F1C] pt-10 sm:flex-row sm:items-center">
                            <div>
                                <h3 className="font-serif text-2xl font-normal text-[#1A1F1C] not-italic">
                                    Start free with Docker, upgrade anytime.
                                </h3>
                                <p className="mt-1 text-sm text-[#545B56]">
                                    Inspect the MIT codebase first or benchmark live GPU cloud rates.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/gpu-pricing"
                                    className="inline-flex h-11 items-center gap-2 border border-[#1A1F1C] bg-transparent px-5 font-mono text-xs uppercase tracking-[0.1em] text-[#1A1F1C] transition-colors hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
                                >
                                    <span>GPU Pricing Index</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                                <Link
                                    href="https://gumroad.com/l/computehub-pro"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-11 items-center gap-2 border border-[#1A1F1C] bg-[#1A1F1C] px-5 font-mono text-xs uppercase tracking-[0.1em] text-[#F4F1E8] transition-colors hover:border-[#B5381A] hover:bg-[#B5381A]"
                                >
                                    <span>Buy Pro — $49</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
