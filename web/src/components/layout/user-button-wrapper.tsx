"use client";

import { UserButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppAuth, useAppUser, useAuthMode } from "@/contexts/auth-context";

function ClerkUserButton() {
    return <UserButton afterSignOutUrl="/" />;
}

function LocalUserButton() {
    const router = useRouter();
    const { isSignedIn, signOut } = useAppAuth();
    const { user } = useAppUser();

    if (!isSignedIn) {
        return (
            <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/login")}
                className="text-xs"
            >
                Sign In
            </Button>
        );
    }

    const email = user?.primaryEmailAddress?.emailAddress || "admin@computehub.local";

    const handleSignOut = async () => {
        await signOut();
        router.push("/login");
    };

    return (
        <div className="flex items-center gap-2 min-w-0">
            <div
                className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 truncate max-w-[150px]"
                title={email}
            >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{email}</span>
            </div>
            <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                onClick={handleSignOut}
                title="Sign out"
                aria-label="Sign out"
            >
                <LogOut className="h-3.5 w-3.5" />
            </Button>
        </div>
    );
}

export function UserButtonWrapper() {
    const authMode = useAuthMode();
    return authMode === "local" ? <LocalUserButton /> : <ClerkUserButton />;
}
