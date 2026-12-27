import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pricing — Free Open-Source & $49 Lifetime Pro License",
    description:
        "Self-host ComputeHub free forever under the MIT License. Unlock automation rules, cost-limit auto-shutdown, auto-restart, and Telegram/Webhook alerts with a one-time $49 lifetime Pro license.",
    alternates: {
        canonical: "https://computehub.pardpro.ca/pricing",
    },
    openGraph: {
        title: "ComputeHub Pricing — Free Open-Source & $49 Lifetime Pro License",
        description:
            "Open-source forever. Optional Pro automation & notification features with a one-time $49 payment — no subscriptions or recurring fees.",
        url: "https://computehub.pardpro.ca/pricing",
        type: "website",
    },
};

export default function PricingLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <>{children}</>;
}
