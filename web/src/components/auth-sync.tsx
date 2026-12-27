"use client";

import { useAuth } from "@clerk/nextjs";
import { useEffect } from "react";
import { setAuthToken } from "@/lib/api";
import { useAuthMode } from "@/contexts/auth-context";
import { getLocalToken, LOCAL_AUTH_EVENT } from "@/lib/local-auth";

function ClerkAuthSync() {
    const { getToken, isSignedIn } = useAuth();

    useEffect(() => {
        const syncToken = async () => {
            if (isSignedIn) {
                const token = await getToken();
                setAuthToken(token);
            } else {
                setAuthToken(null);
            }
        };

        syncToken();

        // Periodic sync to refresh token (Clerk tokens last ~60s)
        const interval = setInterval(syncToken, 55000);
        return () => clearInterval(interval);
    }, [getToken, isSignedIn]);

    return null;
}

function LocalAuthSync() {
    useEffect(() => {
        const syncLocalToken = () => {
            setAuthToken(getLocalToken());
        };

        syncLocalToken();
        window.addEventListener(LOCAL_AUTH_EVENT, syncLocalToken);
        window.addEventListener("storage", syncLocalToken);
        return () => {
            window.removeEventListener(LOCAL_AUTH_EVENT, syncLocalToken);
            window.removeEventListener("storage", syncLocalToken);
        };
    }, []);

    return null;
}

export function AuthSync() {
    const authMode = useAuthMode();
    return authMode === "local" ? <LocalAuthSync /> : <ClerkAuthSync />;
}
