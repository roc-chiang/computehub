import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const ACTIVE_TTL_MS = 90_000;
const SESSION_ID_REGEX = /^[a-zA-Z0-9-]{1,64}$/;

interface PresenceStore {
    sessions: Map<string, number>;
    todayDate: string;
    seenToday: Set<string>;
}

declare global {
    // eslint-disable-next-line no-var
    var __computehubPresence: PresenceStore | undefined;
}

function getUtcDateString(now: Date = new Date()): string {
    return now.toISOString().slice(0, 10);
}

function getPresenceStore(): PresenceStore {
    if (!globalThis.__computehubPresence) {
        globalThis.__computehubPresence = {
            sessions: new Map<string, number>(),
            todayDate: getUtcDateString(),
            seenToday: new Set<string>(),
        };
    }

    const store = globalThis.__computehubPresence;
    const now = Date.now();
    const currentUtcDate = getUtcDateString(new Date(now));

    if (store.todayDate !== currentUtcDate) {
        store.todayDate = currentUtcDate;
        store.seenToday.clear();
    }

    for (const [sessionId, lastSeen] of store.sessions.entries()) {
        if (now - lastSeen > ACTIVE_TTL_MS) {
            store.sessions.delete(sessionId);
        }
    }

    return store;
}

function sanitizeSessionId(raw: unknown): string | null {
    if (typeof raw !== "string") return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (SESSION_ID_REGEX.test(trimmed)) {
        return trimmed;
    }
    const cleaned = trimmed.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 64);
    return cleaned.length > 0 ? cleaned : null;
}

function buildResponse(store: PresenceStore) {
    return NextResponse.json(
        {
            activeNow: Math.max(store.sessions.size, 0),
            visitorsToday: store.seenToday.size,
            updatedAt: new Date().toISOString(),
        },
        {
            headers: {
                "Cache-Control": "no-store, no-cache, must-revalidate",
            },
        }
    );
}

export async function GET() {
    const store = getPresenceStore();
    return buildResponse(store);
}

export async function POST(request: Request) {
    const store = getPresenceStore();

    try {
        const body = (await request.json()) as { sessionId?: unknown } | null;
        const sessionId = sanitizeSessionId(body?.sessionId);
        if (sessionId) {
            store.sessions.set(sessionId, Date.now());
            store.seenToday.add(sessionId);
        }
    } catch {
        // Ignore malformed JSON bodies; still return current real counts
    }

    return buildResponse(store);
}
