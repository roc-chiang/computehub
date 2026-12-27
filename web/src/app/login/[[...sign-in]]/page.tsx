"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SignIn } from "@clerk/nextjs";
import { Cpu, Lock, Mail, AlertCircle, Loader2 } from "lucide-react";
import { useAuthMode } from "@/contexts/auth-context";
import { API_BASE_URL, setAuthToken } from "@/lib/api";
import { setLocalAuth } from "@/lib/local-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function LocalLoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [email, setEmail] = useState("admin@computehub.local");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        try {
            const res = await fetch(`${API_BASE_URL}/auth/local/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim(), password }),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                setError(data?.detail || "Invalid email or password");
                return;
            }

            setLocalAuth(data.access_token, data.user || { email: email.trim(), role: "admin" });
            setAuthToken(data.access_token);

            const redirectUrl = searchParams?.get("redirect_url");
            const safeRedirect =
                redirectUrl && redirectUrl.startsWith("/") && !redirectUrl.startsWith("//")
                    ? redirectUrl
                    : "/dashboard";
            router.push(safeRedirect);
        } catch {
            setError("Unable to reach the ComputeHub API server. Please check that the backend is running.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-cream-50 px-4 py-12 dark:bg-zinc-950">
            <Card className="w-full max-w-md shadow-lg border-cream-200 dark:border-zinc-800">
                <CardHeader className="space-y-2 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <Cpu className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        Sign in to ComputeHub
                    </CardTitle>
                    <CardDescription>
                        Self-hosted local admin authentication
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="local-email">Admin Email</Label>
                            <div className="relative">
                                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="local-email"
                                    type="email"
                                    required
                                    autoComplete="username"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@computehub.local"
                                    className="pl-9"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="local-password">Password</Label>
                            <div className="relative">
                                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="local-password"
                                    type="password"
                                    required
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your local admin password"
                                    className="pl-9"
                                />
                            </div>
                        </div>

                        <Button type="submit" className="w-full bg-brand text-white hover:bg-brand-dark" disabled={submitting}>
                            {submitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}

function ClerkLoginView() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
            <SignIn />
        </div>
    );
}

export default function Page() {
    const authMode = useAuthMode();

    if (authMode === "local") {
        return (
            <Suspense fallback={<div className="flex min-h-screen items-center justify-center" />}>
                <LocalLoginForm />
            </Suspense>
        );
    }

    return <ClerkLoginView />;
}
