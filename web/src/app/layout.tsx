import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";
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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://computehub.pardpro.ca"),
  title: {
    default: "ComputeHub — Multi-Cloud GPU Server Pricing & Deployment Hub",
    template: "%s | ComputeHub",
  },
  description:
    "Compare live cloud GPU server pricing (NVIDIA H100, A100, RTX 4090, A6000), benchmark hourly costs, get instant GPU server quotes, and deploy across multi-cloud providers in Canada and worldwide.",
  alternates: {
    canonical: "https://computehub.pardpro.ca",
  },
  openGraph: {
    type: "website",
    siteName: "ComputeHub",
    title: "ComputeHub — Multi-Cloud GPU Server Pricing & Deployment Hub",
    description:
      "Open-source multi-cloud GPU management and 2026 GPU Cloud Pricing Index. Compare H200, H100, A100, L40S, and RTX 4090 pricing across RunPod, Vast.ai, Lambda, CoreWeave, AWS, and GCP.",
    url: "https://computehub.pardpro.ca",
  },
  twitter: {
    card: "summary_large_image",
    title: "ComputeHub — Multi-Cloud GPU Server Pricing & Deployment Hub",
    description:
      "Open-source multi-cloud GPU management & 2026 GPU Cloud Pricing Index across RunPod, Vast.ai, Lambda, CoreWeave, AWS, and GCP.",
  },
};

import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/toaster";
import { AuthSync } from "@/components/auth-sync";
import { ErrorBoundary } from "@/components/error-boundary";
import { OfflineIndicator } from "@/components/offline-indicator";
import { ClientProviders } from "@/components/providers";
import { DevQuickLogin } from "@/components/dev-quick-login";
import { ClerkAuthProvider, LocalAuthProvider } from "@/contexts/auth-context";
import type { AuthMode } from "@/lib/local-auth";

async function getPublicAuthConfig(): Promise<{ authMode: AuthMode; clerkKey: string | null }> {
  const envAuthMode = (process.env.NEXT_PUBLIC_AUTH_MODE || "").trim().toLowerCase();
  const envClerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || null;

  if (envAuthMode === "local") {
    return { authMode: "local", clerkKey: null };
  }

  if (envClerkKey) {
    return { authMode: "clerk", clerkKey: envClerkKey };
  }

  try {
    // Fallback to backend configuration for self-hosted instances without build-time env vars
    const backendUrl =
      process.env.INTERNAL_API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      process.env.API_URL ||
      "http://127.0.0.1:8000";
    const res = await fetch(`${backendUrl}/api/v1/admin/config/public`, {
      signal: AbortSignal.timeout(1500),
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      return { authMode: "clerk", clerkKey: null };
    }
    const data = await res.json();
    const authMode: AuthMode = data.authMode === "local" ? "local" : "clerk";
    return {
      authMode,
      clerkKey: data.clerkPublishableKey || null,
    };
  } catch {
    // Expected if backend is offline or unreachable during SSR / static generation
    return { authMode: "clerk", clerkKey: null };
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { authMode, clerkKey } = await getPublicAuthConfig();

  const innerContent = (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(newsreader.variable, ibmPlexSans.variable, ibmPlexMono.variable)}
    >
      <body className={cn(ibmPlexSans.className, "min-h-screen bg-background font-sans antialiased text-foreground")}>
        <ErrorBoundary>
          {authMode === "local" ? (
            <LocalAuthProvider>
              <ClientProviders>
                <AuthSync />
                {children}
                <Toaster />
                <OfflineIndicator />
                <DevQuickLogin />
              </ClientProviders>
            </LocalAuthProvider>
          ) : (
            <ClerkAuthProvider>
              <ClientProviders>
                <AuthSync />
                {children}
                <Toaster />
                <OfflineIndicator />
                <DevQuickLogin />
              </ClientProviders>
            </ClerkAuthProvider>
          )}
        </ErrorBoundary>
      </body>
    </html>
  );

  if (authMode === "local") {
    return innerContent;
  }

  return (
    <ClerkProvider publishableKey={clerkKey || ""} signInUrl="/login">
      {innerContent}
    </ClerkProvider>
  );
}

