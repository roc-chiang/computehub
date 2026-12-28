"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const STORAGE_KEY = "ch_presence_id";
const HEARTBEAT_MS = 30_000;

interface PresencePayload {
    activeNow: number;
    visitorsToday: number;
    updatedAt: string;
}

function getOrCreateSessionId(): string {
    try {
        const existing = window.sessionStorage.getItem(STORAGE_KEY);
        if (existing && /^[a-zA-Z0-9-]{1,64}$/.test(existing)) {
            return existing;
        }
        const generated =
            typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
                ? crypto.randomUUID()
                : `sess-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
        window.sessionStorage.setItem(STORAGE_KEY, generated);
        return generated;
    } catch {
        return `sess-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    }
}

export function LivePresenceBar() {
    const [presence, setPresence] = useState<PresencePayload | null>(null);

    useEffect(() => {
        let cancelled = false;
        const sessionId = getOrCreateSessionId();

        async function sendHeartbeat() {
            if (document.visibilityState !== "visible") return;
            try {
                const res = await fetch("/api/presence", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sessionId }),
                    cache: "no-store",
                });
                if (!res.ok) return;
                const data = (await res.json()) as PresencePayload;
                if (!cancelled && typeof data.activeNow === "number") {
                    setPresence(data);
                }
            } catch {
                // Silent failure; strip remains cleanly legible with fallback copy
            }
        }

        sendHeartbeat();

        const intervalId = window.setInterval(() => {
            if (document.visibilityState === "visible") {
                sendHeartbeat();
            }
        }, HEARTBEAT_MS);

        function handleVisibilityChange() {
            if (document.visibilityState === "visible") {
                sendHeartbeat();
            }
        }

        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            cancelled = true;
            window.clearInterval(intervalId);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, []);

    return (
        <div className="border-y border-[#1A1F1C] bg-[#EAE5D8]">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.11em] text-[#1A1F1C] sm:px-6 lg:flex-row lg:items-center lg:px-8">
                {/* Real Live Presence Telemetry */}
                <div className="flex flex-wrap items-center gap-2.5">
                    <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 shrink-0 bg-[#B5381A]"
                    />
                    {presence ? (
                        <span>
                            <strong className="font-semibold text-[#1A1F1C]">
                                {presence.activeNow}
                            </strong>{" "}
                            active on computehub.pardpro.ca right now
                            <span className="mx-2 text-[#545B56]">·</span>
                            <span className="text-[#545B56]">
                                {presence.visitorsToday}{" "}
                                {presence.visitorsToday === 1 ? "session" : "sessions"} today
                            </span>
                        </span>
                    ) : (
                        <span className="text-[#545B56]">
                            Live telemetry · computehub.pardpro.ca
                        </span>
                    )}
                </div>

                {/* Verifiable Open-Source Trust Facts */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#545B56]">
                    <span>MIT Licensed · 34 Security Tests Passing · Zero Compute Markup</span>
                    <Link
                        href="https://github.com/roc-chiang/computehub"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#1A1F1C] underline-offset-4 hover:text-[#B5381A] hover:underline"
                    >
                        <span>Verify on GitHub</span>
                        <ArrowUpRight className="h-3 w-3" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
