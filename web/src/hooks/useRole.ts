// Custom hook to check user role
"use client";

import { useAppUser, useAuthMode } from "@/contexts/auth-context";

export function useRole() {
    const authMode = useAuthMode();
    const { user, isLoaded, isSignedIn } = useAppUser();

    if (authMode === "local") {
        if (!isLoaded) {
            return { role: null, isAdmin: false, isLoaded: false, isLoading: true };
        }
        if (!isSignedIn) {
            return { role: null, isAdmin: false, isLoaded: true, isLoading: false };
        }
        const role = (user?.publicMetadata?.role as string | undefined) || "admin";
        return { role, isAdmin: role === "admin", isLoaded: true, isLoading: false };
    }

    if (!isLoaded) {
        return { role: null, isAdmin: false, isLoaded: false, isLoading: true };
    }

    const role = user?.publicMetadata?.role as string | undefined;
    const isAdmin = role === "admin";

    return { role, isAdmin, isLoaded: true, isLoading: false };
}
