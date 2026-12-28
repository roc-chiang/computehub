"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getAllSettings } from "@/lib/admin-settings-api";
import { setAuthToken } from "@/lib/api";
import { useAppAuth } from "@/contexts/auth-context";
import { useRole } from "@/hooks/useRole";

interface SettingsContextType {
    settings: Record<string, string>;
    loading: boolean;
    getSetting: (key: string, defaultValue?: string) => string;
}

const SettingsContext = createContext<SettingsContextType>({
    settings: {},
    loading: true,
    getSetting: () => "",
});

const defaultSettings = {
    platform_name: "ComputeHub",
    support_email: "support@computehub.com",
    platform_url: "https://computehub.pardpro.ca",
};

export function SettingsProvider({ children }: { children: React.ReactNode }) {
    const { isSignedIn, isLoaded: authLoaded, getToken } = useAppAuth();
    const { isAdmin, isLoaded: roleLoaded } = useRole();
    const [settings, setSettings] = useState<Record<string, string>>(defaultSettings);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoaded || !roleLoaded) return;
        if (!isSignedIn || !isAdmin) {
            setLoading(false);
            return;
        }

        let active = true;
        const fetchSettings = async () => {
            try {
                const token = await getToken();
                if (!token || !active) return;
                setAuthToken(token);
                const data = await getAllSettings(false);
                if (!active) return;
                const settingsMap: Record<string, string> = { ...defaultSettings };
                data.forEach((setting) => {
                    settingsMap[setting.key] = setting.value;
                });
                setSettings(settingsMap);
            } catch (error) {
                console.warn("Unable to load administrator settings; using defaults.", error);
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchSettings();
        return () => {
            active = false;
        };
    }, [authLoaded, roleLoaded, isSignedIn, isAdmin, getToken]);

    const getSetting = (key: string, defaultValue: string = "") => {
        return settings[key] || defaultValue;
    };

    return (
        <SettingsContext.Provider value={{ settings, loading, getSetting }}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error("useSettings must be used within a SettingsProvider");
    }
    return context;
}
