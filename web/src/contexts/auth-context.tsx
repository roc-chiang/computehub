"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth as useClerkAuth, useUser as useClerkUser } from "@clerk/nextjs";
import { setAuthToken } from "@/lib/api";
import {
    AuthMode,
    clearLocalAuth,
    getLocalToken,
    getLocalUser,
    LOCAL_AUTH_EVENT,
    LocalUser,
} from "@/lib/local-auth";

export interface AppUser {
    id: string;
    firstName?: string | null;
    lastName?: string | null;
    fullName?: string | null;
    imageUrl?: string;
    primaryEmailAddress?: { emailAddress: string } | null;
    emailAddresses?: Array<{ emailAddress: string }>;
    publicMetadata?: { role?: string; [key: string]: unknown };
}

export interface AppAuthContextValue {
    authMode: AuthMode;
    isLoaded: boolean;
    isSignedIn: boolean;
    userId: string | null;
    getToken: () => Promise<string | null>;
    signOut: () => Promise<void>;
    user: AppUser | null;
}

const defaultAuthContext: AppAuthContextValue = {
    authMode: "clerk",
    isLoaded: false,
    isSignedIn: false,
    userId: null,
    getToken: async () => null,
    signOut: async () => {},
    user: null,
};

const AppAuthContext = createContext<AppAuthContextValue>(defaultAuthContext);

export function ClerkAuthProvider({ children }: { children: React.ReactNode }) {
    const clerkAuth = useClerkAuth();
    const clerkUser = useClerkUser();

    const mappedUser: AppUser | null = useMemo(() => {
        const u = clerkUser.user;
        if (!u) return null;
        return {
            id: u.id,
            firstName: u.firstName,
            lastName: u.lastName,
            fullName: u.fullName,
            imageUrl: u.imageUrl,
            primaryEmailAddress: u.primaryEmailAddress
                ? { emailAddress: u.primaryEmailAddress.emailAddress }
                : null,
            emailAddresses: u.emailAddresses?.map((e) => ({ emailAddress: e.emailAddress })),
            publicMetadata: (u.publicMetadata as { role?: string; [key: string]: unknown }) || {},
        };
    }, [clerkUser.user]);

    const value = useMemo<AppAuthContextValue>(
        () => ({
            authMode: "clerk",
            isLoaded: Boolean(clerkAuth.isLoaded && clerkUser.isLoaded),
            isSignedIn: Boolean(clerkAuth.isSignedIn),
            userId: clerkAuth.userId ?? null,
            getToken: () => clerkAuth.getToken(),
            signOut: async () => {
                await clerkAuth.signOut();
            },
            user: mappedUser,
        }),
        [clerkAuth, clerkUser.isLoaded, mappedUser]
    );

    return <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>;
}

export function LocalAuthProvider({ children }: { children: React.ReactNode }) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [token, setToken] = useState<string | null>(null);
    const [localUser, setLocalUser] = useState<LocalUser | null>(null);

    const syncFromStorage = useCallback(() => {
        const storedToken = getLocalToken();
        const storedUser = getLocalUser();
        setToken(storedToken);
        setLocalUser(storedUser);
        setAuthToken(storedToken);
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        syncFromStorage();
        const handleChange = () => syncFromStorage();
        window.addEventListener(LOCAL_AUTH_EVENT, handleChange);
        window.addEventListener("storage", handleChange);
        return () => {
            window.removeEventListener(LOCAL_AUTH_EVENT, handleChange);
            window.removeEventListener("storage", handleChange);
        };
    }, [syncFromStorage]);

    const getToken = useCallback(async () => getLocalToken(), []);

    const signOut = useCallback(async () => {
        clearLocalAuth();
        setAuthToken(null);
        setToken(null);
        setLocalUser(null);
    }, []);

    const mappedUser: AppUser | null = useMemo(() => {
        if (!token || !localUser) return null;
        const namePart = localUser.email.split("@")[0] || "Admin";
        return {
            id: `local:${localUser.email}`,
            firstName: namePart,
            lastName: null,
            fullName: namePart,
            imageUrl: undefined,
            primaryEmailAddress: { emailAddress: localUser.email },
            emailAddresses: [{ emailAddress: localUser.email }],
            publicMetadata: { role: localUser.role || "admin" },
        };
    }, [token, localUser]);

    const value = useMemo<AppAuthContextValue>(
        () => ({
            authMode: "local",
            isLoaded,
            isSignedIn: Boolean(token && localUser),
            userId: localUser ? `local:${localUser.email}` : null,
            getToken,
            signOut,
            user: mappedUser,
        }),
        [isLoaded, token, localUser, getToken, signOut, mappedUser]
    );

    return <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>;
}

export function useAuthMode(): AuthMode {
    return useContext(AppAuthContext).authMode;
}

export function useAppAuth() {
    const ctx = useContext(AppAuthContext);
    return {
        authMode: ctx.authMode,
        isLoaded: ctx.isLoaded,
        isSignedIn: ctx.isSignedIn,
        userId: ctx.userId,
        getToken: ctx.getToken,
        signOut: ctx.signOut,
    };
}

export function useAppUser() {
    const ctx = useContext(AppAuthContext);
    return {
        isLoaded: ctx.isLoaded,
        isSignedIn: ctx.isSignedIn,
        user: ctx.user,
    };
}
