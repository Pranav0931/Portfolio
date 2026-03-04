"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background blobs */}
            <div
                className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle, rgba(124,58,237,0.6) 0%, rgba(13,148,136,0.2) 50%, transparent 70%)",
                    filter: "blur(80px)",
                    animation: "blob 10s infinite",
                }}
            />
            <div
                className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full opacity-6 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle, rgba(13,148,136,0.4) 0%, transparent 70%)",
                    filter: "blur(60px)",
                    animation: "blob 14s infinite reverse",
                }}
            />

            {/* Grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.025] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="section-container relative z-10 text-center py-32">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="inline-flex items-center gap-2 mb-8"
                >
                    <span
                        className="px-3 py-1 rounded-full text-xs font-medium font-mono"
                        style={{
                            background: "rgba(124,58,237,0.12)",
                            color: "#a78bfa",
                            border: "1px solid rgba(124,58,237,0.2)",
                        }}
                    >
                        <span className="inline-block w-2 h-2 bg-accent-teal-light rounded-full mr-2 animate-pulse" />
                        Open to internships & collaborations
                    </span>
                </motion.div>

                {/* Greeting */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-text-secondary text-lg mb-3 font-medium"
                >
                    Hi, I&apos;m
                </motion.p>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight mb-6 leading-none"
                >
                    <span className="gradient-text">Pranav</span>
                    <br />
                    <span className="text-text-primary">Tapdiya</span>
                </motion.h1>

                {/* Role */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.45 }}
                    className="flex flex-wrap items-center justify-center gap-2 mb-8"
                >
                    {["Data Science Student", "AI Developer", "App Builder"].map(
                        (role, i) => (
                            <span
                                key={role}
                                className="text-text-secondary text-sm sm:text-base font-medium"
                            >
                                {role}
                                {i < 2 && (
                                    <span className="ml-2 text-accent opacity-60">·</span>
                                )}
                            </span>
                        )
                    )}
                </motion.div>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.55 }}
                    className="text-text-secondary max-w-xl mx-auto text-base sm:text-lg mb-12 leading-relaxed"
                >
                    Building reliable, real-world systems with AI &amp; software.
                    <br />
                    <span className="text-text-muted text-sm">
                        3rd-year DS @ RCOEM Nagpur · Founder @aakaraistudios
                    </span>
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.65 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <a href="#projects" className="btn-primary">
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 11H5m0 0l7-7m-7 7l7 7"
                            />
                        </svg>
                        View Projects
                    </a>
                    <a href="#contact" className="btn-outline">
                        Get in Touch
                    </a>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-text-muted text-xs font-mono tracking-widest uppercase">
                        scroll
                    </span>
                    <div className="w-px h-8 bg-gradient-to-b from-accent/40 to-transparent animate-pulse" />
                </motion.div>
            </div>
        </section>
    );
}
