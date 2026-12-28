import React from "react";

interface ComputeHubLogoProps {
    size?: number;
    className?: string;
}

/**
 * ComputeHub Silicon Die & Pin-1 Mark
 * Chamfered #1A1F1C GPU die monolith + #F4F1E8 negative-space "C" aperture + #B5381A Pin-1 registration dot.
 */
export function ComputeHubLogo({ size = 24, className }: ComputeHubLogoProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
        >
            <path d="M6 2H26L30 6V26L26 30H6L2 26V6L6 2Z" fill="#1A1F1C" />
            <circle cx="7.5" cy="7.5" r="1.9" fill="#B5381A" />
            <path d="M10 10H22V13.8H14V18.2H22V22H10V10Z" fill="#F4F1E8" />
        </svg>
    );
}
