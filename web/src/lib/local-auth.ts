export type AuthMode = "clerk" | "local";

export const LOCAL_TOKEN_KEY = "computehub_local_token";
export const LOCAL_USER_KEY = "computehub_local_user";
export const LOCAL_AUTH_EVENT = "computehub-local-auth-change";

export interface LocalUser {
    email: string;
    role: string;
}

export function isLocalAuthMode(): boolean {
    return (process.env.NEXT_PUBLIC_AUTH_MODE || "").trim().toLowerCase() === "local";
}

export function getLocalToken(): string | null {
    if (typeof window === "undefined") return null;
    try {
        return window.localStorage.getItem(LOCAL_TOKEN_KEY);
    } catch {
        return null;
    }
}

export function getLocalUser(): LocalUser | null {
    if (typeof window === "undefined") return null;
    try {
        const raw = window.localStorage.getItem(LOCAL_USER_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as Partial<LocalUser>;
        if (!parsed || typeof parsed.email !== "string") return null;
        return {
            email: parsed.email,
            role: typeof parsed.role === "string" ? parsed.role : "admin",
        };
    } catch {
        return null;
    }
}

export function setLocalAuth(token: string, user: LocalUser): void {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.setItem(LOCAL_TOKEN_KEY, token);
        window.localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
        window.dispatchEvent(new Event(LOCAL_AUTH_EVENT));
    } catch {
        // Ignore storage quota / privacy mode errors
    }
}

export function clearLocalAuth(): void {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.removeItem(LOCAL_TOKEN_KEY);
        window.localStorage.removeItem(LOCAL_USER_KEY);
        window.dispatchEvent(new Event(LOCAL_AUTH_EVENT));
    } catch {
        // Ignore storage errors
    }
}
