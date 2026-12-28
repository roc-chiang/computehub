import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import { LandingHeader } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { LivePresenceBar } from "@/components/landing/live-presence-bar";
import { TrustLedger } from "@/components/landing/trust-ledger";
import { Features } from "@/components/landing/features";
import { CommunityVoices } from "@/components/landing/community-voices";
import { Pricing } from "@/components/landing/pricing";
import { About } from "@/components/landing/about";
import { Footer } from "@/components/landing/footer";
import { cn } from "@/lib/utils";

const newsreader = Newsreader({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    style: ["normal"],
    variable: "--font-newsreader",
    display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-ibm-plex-sans",
    display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-ibm-plex-mono",
    display: "swap",
});

export default function Home() {
    return (
        <div
            className={cn(
                newsreader.variable,
                ibmPlexSans.variable,
                ibmPlexMono.variable,
                "flex min-h-screen flex-col bg-[#F4F1E8] font-sans text-[#1A1F1C] selection:bg-[#1A1F1C] selection:text-[#F4F1E8]"
            )}
        >
            <LandingHeader />

            <main className="flex-1">
                <Hero />
                <LivePresenceBar />
                <TrustLedger />
                <Features />
                <CommunityVoices />
                <Pricing />
                <About />
            </main>

            <Footer />
        </div>
    );
}
