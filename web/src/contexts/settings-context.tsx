"use client";

import React, { createContext, useContext, useState } from "react";

interface SettingsContextType {
    settings: Record<string, string>;
    loading: boolean;
    getSetting: (key: string, defaultValue?: string) => string;
}

const defaultSettings: Record<string, string> = {
    platform_name: "ComputeHub",
    support_email: "support@computehub.com",
    platform_url: "https://computehub.pardpro.ca",
};

const SettingsContext = createContext<SettingsContextType>({
    settings: defaultSettings,
    loading: false,
    getSetting: (key, defaultValue = "") => defaultSettings[key] || defaultValue,
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
    const [settings] = useState<Record<string, string>>(defaultSettings);

    const getSetting = (key: string, defaultValue: string = "") => {
        return settings[key] || defaultValue;
    };

    return (
        <SettingsContext.Provider value={{ settings, loading: false, getSetting }}>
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
