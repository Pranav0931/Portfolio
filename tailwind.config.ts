import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
                mono: ["JetBrains Mono", "monospace"],
            },
            colors: {
                background: "#0a0a0f",
                surface: "#12121a",
                "surface-2": "#1a1a28",
                accent: {
                    DEFAULT: "#7c3aed",
                    light: "#a78bfa",
                    teal: "#0d9488",
                    "teal-light": "#5eead4",
                },
                border: "#1e1e2e",
                "text-primary": "#e2e8f0",
                "text-secondary": "#94a3b8",
                "text-muted": "#64748b",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-hero": "radial-gradient(ellipse at 50% 0%, rgba(124, 58, 237, 0.15) 0%, transparent 60%)",
                "glow-accent": "radial-gradient(circle at center, rgba(124,58,237,0.15), transparent 70%)",
            },
            animation: {
                "fade-up": "fadeUp 0.6s ease-out forwards",
                "fade-in": "fadeIn 0.8s ease-out forwards",
                blob: "blob 8s infinite",
            },
            keyframes: {
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                blob: {
                    "0%": { transform: "translate(0px, 0px) scale(1)" },
                    "33%": { transform: "translate(20px, -15px) scale(1.05)" },
                    "66%": { transform: "translate(-15px, 10px) scale(0.95)" },
                    "100%": { transform: "translate(0px, 0px) scale(1)" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
