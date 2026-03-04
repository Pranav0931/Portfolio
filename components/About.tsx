"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

function FadeInSection({
    children,
    delay = 0,
}: {
    children: React.ReactNode;
    delay?: number;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
}

export default function About() {
    return (
        <section id="about" className="py-24 relative">
            <div className="section-container">
                <FadeInSection>
                    <div className="flex flex-col items-center text-center mb-16">
                        <span className="text-xs font-mono text-accent-light mb-3 tracking-widest uppercase">
                            about
                        </span>
                        <h2 className="section-heading">About Me</h2>
                        <div className="w-12 h-1 rounded-full mt-3" style={{ background: "linear-gradient(90deg, #7c3aed, #0d9488)" }} />
                    </div>
                </FadeInSection>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left – Avatar + info card */}
                    <FadeInSection delay={0.1}>
                        <div className="flex flex-col items-center lg:items-start gap-6">
                            {/* Profile Photo */}
                            <div className="relative">
                                <div
                                    className="w-52 h-64 rounded-3xl overflow-hidden"
                                    style={{
                                        border: "1px solid rgba(124,58,237,0.25)",
                                        boxShadow: "0 0 40px rgba(124,58,237,0.15)",
                                    }}
                                >
                                    <Image
                                        src="/pranav1.JPG"
                                        alt="Pranav Tapdiya"
                                        width={208}
                                        height={256}
                                        className="w-full h-full object-cover object-top"
                                        priority
                                    />
                                </div>
                                {/* Floating badge */}
                                <div
                                    className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl text-xs font-medium"
                                    style={{
                                        background: "rgba(13,148,136,0.15)",
                                        border: "1px solid rgba(13,148,136,0.25)",
                                        color: "#5eead4",
                                    }}
                                >
                                    3rd Year · RCOEM
                                </div>
                            </div>

                            {/* Quick stats */}
                            <div className="grid grid-cols-3 gap-3 w-full max-w-xs">
                                {[
                                    { label: "Projects", value: "4+" },
                                    { label: "Skills", value: "16+" },
                                    { label: "Year", value: "2026" },
                                ].map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="glass-card p-3 rounded-xl text-center"
                                    >
                                        <div className="text-lg font-bold gradient-text">{stat.value}</div>
                                        <div className="text-text-muted text-xs">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FadeInSection>

                    {/* Right – Bio */}
                    <FadeInSection delay={0.2}>
                        <div className="space-y-6">
                            <p className="text-text-secondary leading-relaxed text-base sm:text-lg">
                                I&apos;m a{" "}
                                <span className="text-text-primary font-semibold">
                                    3rd-year Data Science student
                                </span>{" "}
                                at{" "}
                                <span className="text-accent-light font-medium">
                                    Ramdeobaba College of Engineering and Management, Nagpur.
                                </span>{" "}
                                I work on practical AI systems and application-level software. I
                                combine strong fundamentals with real development experience to
                                solve problems that matter.
                            </p>

                            <div
                                className="p-5 rounded-xl"
                                style={{
                                    background: "rgba(124,58,237,0.06)",
                                    border: "1px solid rgba(124,58,237,0.15)",
                                }}
                            >
                                <p className="text-text-secondary leading-relaxed text-sm">
                                    <span className="text-accent-light font-semibold">
                                        Founder of aakaraistudios
                                    </span>{" "}
                                    — where I build AI-powered content systems and creative tech
                                    solutions, working with creators using modern AI workflows.
                                </p>
                            </div>

                            {/* Focus areas */}
                            <div>
                                <p className="text-text-muted text-xs font-mono uppercase tracking-widest mb-3">
                                    Focus Areas
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        "Generative AI",
                                        "AI Systems",
                                        "Android Dev",
                                        "Web Apps",
                                        "Real-world Software",
                                    ].map((area) => (
                                        <span key={area} className="tech-badge">
                                            {area}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <a href="#contact" className="btn-primary inline-flex mt-2">
                                Let&apos;s Connect
                            </a>
                        </div>
                    </FadeInSection>
                </div>
            </div>
        </section>
    );
}
