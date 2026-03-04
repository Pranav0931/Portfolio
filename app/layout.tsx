import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Pranav Tapdiya — Data Science Student & Developer",
    description:
        "Portfolio of Pranav Tapdiya — showcasing practical AI systems, Android & web apps, and developer skills. 3rd-year Data Science student at RCOEM Nagpur.",
    keywords: [
        "Pranav Tapdiya",
        "Data Science",
        "AI Developer",
        "Android Developer",
        "RCOEM",
        "Portfolio",
        "Next.js",
        "Generative AI",
    ],
    authors: [{ name: "Pranav Tapdiya" }],
    creator: "Pranav Tapdiya",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://pranavtapdiya.vercel.app",
        title: "Pranav Tapdiya — Data Science Student & Developer",
        description:
            "Portfolio of Pranav Tapdiya — showcasing practical AI systems, apps, and developer skills.",
        siteName: "Pranav Tapdiya Portfolio",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "Pranav Tapdiya — Data Science Student & Developer",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Pranav Tapdiya — Data Science Student & Developer",
        description:
            "Portfolio of Pranav Tapdiya — showcasing practical AI systems, apps, and developer skills.",
        images: ["/og-image.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="bg-background text-text-primary">{children}</body>
        </html>
    );
}
