"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyCommandButtonProps {
    command: string;
}

export function CopyCommandButton({ command }: CopyCommandButtonProps) {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(command);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback for older or restricted clipboard contexts
            const textarea = document.createElement("textarea");
            textarea.value = command;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand("copy");
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
            } finally {
                document.body.removeChild(textarea);
            }
        }
    }

    return (
        <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1.5 border-l border-[#CFC8B8] bg-[#F4F1E8] px-3.5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#1A1F1C] transition-colors hover:bg-[#1A1F1C] hover:text-[#F4F1E8]"
            aria-label={copied ? "Command copied" : "Copy Docker Compose command"}
        >
            {copied ? (
                <>
                    <Check className="h-3.5 w-3.5 text-[#B5381A]" />
                    <span>Copied</span>
                </>
            ) : (
                <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                </>
            )}
        </button>
    );
}
