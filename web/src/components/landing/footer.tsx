import Link from "next/link";

function FooterMonogram() {
    return (
        <span
            aria-hidden="true"
            className="inline-flex h-5 w-5 items-center justify-center border border-[#1A1F1C] bg-[#1A1F1C] text-[#F4F1E8]"
        >
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <rect x="1" y="1" width="4" height="4" fill="currentColor" />
                <rect x="7" y="1" width="4" height="4" stroke="currentColor" strokeWidth="1.2" />
                <rect x="1" y="7" width="4" height="4" stroke="currentColor" strokeWidth="1.2" />
                <rect x="7" y="7" width="4" height="4" fill="#B5381A" />
            </svg>
        </span>
    );
}

export function Footer() {
    return (
        <footer className="border-t border-[#1A1F1C] bg-[#F4F1E8] py-14 text-[#1A1F1C]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 font-sans text-base font-semibold tracking-[-0.02em] text-[#1A1F1C] not-italic"
                        >
                            <FooterMonogram />
                            <span>ComputeHub</span>
                        </Link>
                        <p className="text-sm leading-relaxed text-[#545B56]">
                            Open-source multi-cloud GPU control plane and verified 2026 cloud GPU
                            pricing index.
                        </p>
                        <div className="flex flex-wrap gap-4 font-mono text-xs text-[#545B56]">
                            <Link
                                href="https://github.com/roc-chiang/computehub"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline-offset-4 hover:text-[#1A1F1C] hover:underline"
                            >
                                GitHub
                            </Link>
                            <Link
                                href="https://x.com/rocchiang1"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline-offset-4 hover:text-[#1A1F1C] hover:underline"
                            >
                                X
                            </Link>
                            <Link
                                href="https://www.linkedin.com/in/pengjiang8/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline-offset-4 hover:text-[#1A1F1C] hover:underline"
                            >
                                LinkedIn
                            </Link>
                        </div>
                    </div>

                    {/* Product */}
                    <div>
                        <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1F1C] not-italic">
                            Product
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#545B56]">
                            <li>
                                <Link href="/deploy" className="hover:text-[#1A1F1C]">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link href="/pricing" className="hover:text-[#1A1F1C]">
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link href="/docs" className="hover:text-[#1A1F1C]">
                                    Documentation
                                </Link>
                            </li>
                            <li>
                                <Link href="/#features" className="hover:text-[#1A1F1C]">
                                    Architecture
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1F1C] not-italic">
                            Resources
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#545B56]">
                            <li>
                                <Link href="/gpu-pricing" className="hover:text-[#1A1F1C]">
                                    2026 GPU Pricing Index
                                </Link>
                            </li>
                            <li>
                                <Link href="/gpu-prices" className="hover:text-[#1A1F1C]">
                                    Live GPU Tracker
                                </Link>
                            </li>
                            <li>
                                <Link href="/compare/runpod-vs-vastai" className="hover:text-[#1A1F1C]">
                                    RunPod vs Vast.ai
                                </Link>
                            </li>
                            <li>
                                <Link href="/compare/h100-vs-a100" className="hover:text-[#1A1F1C]">
                                    H100 vs A100
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company & Legal */}
                    <div>
                        <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1F1C] not-italic">
                            Company &amp; Legal
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#545B56]">
                            <li>
                                <Link href="/about" className="hover:text-[#1A1F1C]">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-[#1A1F1C]">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="hover:text-[#1A1F1C]">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="hover:text-[#1A1F1C]">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[#CFC8B8] pt-6 font-mono text-xs text-[#545B56] sm:flex-row sm:items-center">
                    <span>© 2026 PARDPRO TECHNOLOGIES LTD. Open-source under the MIT License.</span>
                    <span className="uppercase tracking-[0.1em]">SELF-HOSTED · ZERO MARKUP</span>
                </div>
            </div>
        </footer>
    );
}
