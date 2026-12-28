"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { cn } from "@/lib/utils";
import { useSettings } from "@/contexts/settings-context";
import { useAppAuth as useAuth } from "@/contexts/auth-context";

const navigation = [
    { name: "GPU Pricing", href: "/gpu-pricing" },
    { name: "Live Prices", href: "/gpu-prices" },
    { name: "Pricing", href: "/pricing" },
    { name: "Docs", href: "/docs" },
    { name: "About", href: "/about" },
];

const GITHUB_REPO_URL = "https://github.com/roc-chiang/computehub";

function BrandMonogram() {
    return (
        <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center border border-[#1A1F1C] bg-[#1A1F1C] text-[#F4F1E8]"
        >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <rect x="1" y="1" width="4" height="4" fill="currentColor" />
                <rect x="7" y="1" width="4" height="4" stroke="currentColor" strokeWidth="1.2" />
                <rect x="1" y="7" width="4" height="4" stroke="currentColor" strokeWidth="1.2" />
                <rect x="7" y="7" width="4" height="4" fill="#B5381A" />
            </svg>
        </span>
    );
}

export function LandingHeader() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();
    const { getSetting } = useSettings();
    const platformName = getSetting("platform_name", "ComputeHub");
    const { isSignedIn, isLoaded } = useAuth();

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith("/#")) {
            if (pathname !== "/") {
                setMobileMenuOpen(false);
                return;
            }

            e.preventDefault();
            const id = href.substring(2);
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
                setMobileMenuOpen(false);
            }
            return;
        }

        setMobileMenuOpen(false);
    };

    const actionHref = mounted && isLoaded && isSignedIn ? "/deploy" : "/login";
    const actionLabel = mounted && isLoaded && isSignedIn ? "Dashboard" : "Log in";

    return (
        <header className="fixed top-0 z-50 w-full border-b border-[#1A1F1C] bg-[#F4F1E8]">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Upright Wordmark + Minimal Geometric Monogram */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2.5 text-base font-semibold tracking-[-0.02em] text-[#1A1F1C] not-italic"
                >
                    <BrandMonogram />
                    <span className="font-sans text-[17px] font-semibold tracking-[-0.02em] not-italic">
                        {platformName}
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
                    {navigation.map((item) => {
                        const isActive =
                            pathname === item.href ||
                            (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={(e) => handleSmoothScroll(e, item.href)}
                                className={cn(
                                    "relative py-1 text-[13px] font-medium tracking-[0.01em] transition-colors",
                                    isActive
                                        ? "text-[#1A1F1C]"
                                        : "text-[#545B56] hover:text-[#1A1F1C]"
                                )}
                            >
                                {item.name}
                                {isActive && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#B5381A]"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-2.5">
                    <Link
                        href={GITHUB_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-none border border-[#1A1F1C] bg-transparent px-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#1A1F1C] transition-colors hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
                        aria-label="ComputeHub on GitHub"
                    >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <Link
                        href={actionHref}
                        className="inline-flex h-9 items-center justify-center rounded-none border border-[#1A1F1C] bg-[#1A1F1C] px-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#F4F1E8] transition-colors hover:border-[#B5381A] hover:bg-[#B5381A]"
                    >
                        {actionLabel}
                    </Link>
                </div>

                {/* Mobile Menu Trigger */}
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <button
                            type="button"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[#1A1F1C] bg-transparent text-[#1A1F1C] transition-colors hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
                            aria-label="Toggle menu"
                        >
                            <Menu className="h-4 w-4" />
                        </button>
                    </SheetTrigger>
                    <SheetContent
                        side="right"
                        className="w-[300px] rounded-none border-l border-[#1A1F1C] bg-[#F4F1E8] p-6"
                    >
                        <VisuallyHidden>
                            <SheetTitle>Navigation Menu</SheetTitle>
                        </VisuallyHidden>
                        <div className="mt-6 flex flex-col gap-6">
                            <div className="border-b border-[#CFC8B8] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#545B56]">
                                Navigation
                            </div>

                            <nav className="flex flex-col divide-y divide-[#CFC8B8] border-b border-[#CFC8B8]">
                                {navigation.map((item) => {
                                    const isActive =
                                        pathname === item.href ||
                                        (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={(e) => handleSmoothScroll(e, item.href)}
                                            className={cn(
                                                "flex items-center justify-between py-3 text-sm font-medium transition-colors",
                                                isActive
                                                    ? "text-[#B5381A]"
                                                    : "text-[#1A1F1C] hover:text-[#B5381A]"
                                            )}
                                        >
                                            <span>{item.name}</span>
                                            {isActive && (
                                                <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                                                    Active
                                                </span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </nav>

                            <div className="flex flex-col gap-2.5 pt-2">
                                <Link
                                    href={GITHUB_REPO_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-none border border-[#1A1F1C] bg-transparent font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#1A1F1C] transition-colors hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
                                >
                                    <span>GitHub</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                                <Link
                                    href={actionHref}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="inline-flex h-10 w-full items-center justify-center rounded-none border border-[#1A1F1C] bg-[#1A1F1C] font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#F4F1E8] transition-colors hover:border-[#B5381A] hover:bg-[#B5381A]"
                                >
                                    {actionLabel}
                                </Link>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}
