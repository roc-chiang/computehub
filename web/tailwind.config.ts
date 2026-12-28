import type { Config } from "tailwindcss";

const config = {
    darkMode: ["class"],
    content: [
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './src/**/*.{ts,tsx}',
    ],
    prefix: "",
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                    dark: "hsl(var(--primary-dark))",
                    light: "hsl(var(--primary-light))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                    oxide: "hsl(var(--accent-oxide))",
                    warm: "hsl(var(--accent-warm))",
                    success: "hsl(var(--success))",
                    error: "hsl(var(--destructive))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                // Industrial-editorial archival paper & charcoal ink tokens
                cream: {
                    50: '#F4F1E8',   // Archival paper background
                    100: '#EAE5D8',  // Recessed ledger surface
                    200: '#CFC8B8',  // Crisp hairlines
                },
                brand: {
                    DEFAULT: '#1A1F1C',  // Deep charcoal ink
                    dark: '#0E1210',     // Deepest ink
                    light: '#EAE5D8',    // Ledger surface tint
                },
                oxide: {
                    DEFAULT: '#B5381A',  // Surgical industrial oxide accent
                    dark: '#8F2B13',
                    light: '#F3DFD9',
                },
                text: {
                    primary: '#1A1F1C',    // Deep charcoal ink
                    secondary: '#545B56',  // Muted graphite
                },
            },
            fontFamily: {
                sans: ['var(--font-ibm-plex-sans)', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                serif: ['var(--font-newsreader)', '"Newsreader"', 'Georgia', 'serif'],
                mono: ['var(--font-ibm-plex-mono)', '"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            fontSize: {
                'homepage-h1': ['52px', { lineHeight: '1.1', fontWeight: '400' }],
                'homepage-h2': ['36px', { lineHeight: '1.15', fontWeight: '400' }],
                'homepage-h3': ['24px', { lineHeight: '1.25', fontWeight: '500' }],
                'homepage-h4': ['18px', { lineHeight: '1.35', fontWeight: '500' }],
                'homepage-body': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
                'homepage-h1-mobile': ['34px', { lineHeight: '1.12', fontWeight: '400' }],
                'homepage-h2-mobile': ['26px', { lineHeight: '1.2', fontWeight: '400' }],
                'homepage-h3-mobile': ['20px', { lineHeight: '1.3', fontWeight: '500' }],
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 1px)",
                sm: "0px",
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
