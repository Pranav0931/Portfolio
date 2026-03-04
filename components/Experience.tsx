"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
    {
        role: "Founder",
        company: "aakaraistudios",
        period: "2024 – Present",
        type: "Entrepreneurship",
        description: [
            "Built AI-powered content systems for creators and businesses.",
            "Developed creative tech solutions using modern AI workflows.",
            "Worked with creators to ship AI-driven content pipelines.",
        ],
        accent: "#7c3aed",
    },
];

export default function Experience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="experience" className="py-24 relative">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at 0% 50%, rgba(13,148,136,0.04) 0%, transparent 60%)",
                }}
            />
            <div className="section-container relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <span className="text-xs font-mono text-accent-teal mb-3 tracking-widest uppercase">
                        background
                    </span>
                    <h2 className="section-heading">Experience</h2>
                    <p className="section-subheading max-w-md">
                        Building and shipping real products.
                    </p>
                    <div
                        className="w-12 h-1 rounded-full"
                        style={{ background: "linear-gradient(90deg, #7c3aed, #0d9488)" }}
                    />
                </motion.div>

                <div className="max-w-2xl mx-auto">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={exp.company}
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
                            className="relative pl-8"
                        >
                            {/* Timeline line */}
                            <div
                                className="absolute left-0 top-0 bottom-0 w-px"
                                style={{
                                    background: `linear-gradient(to bottom, ${exp.accent}, transparent)`,
                                }}
                            />

                            {/* Timeline dot */}
                            <div
                                className="absolute left-0 top-6 w-2 h-2 rounded-full -translate-x-1/2"
                                style={{ background: exp.accent, boxShadow: `0 0 8px ${exp.accent}` }}
                            />

                            <div
                                className="glass-card rounded-2xl p-6"
                                style={{ borderColor: `${exp.accent}18` }}
                            >
                                {/* Header */}
                                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                                    <div>
                                        <h3 className="font-bold text-text-primary text-xl">
                                            {exp.role}
                                        </h3>
                                        <p className="text-accent-light font-semibold text-sm mt-0.5">
                                            {exp.company}
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-end gap-1.5">
                                        <span
                                            className="px-3 py-1 rounded-full text-xs font-medium"
                                            style={{
                                                background: `${exp.accent}15`,
                                                color: exp.accent,
                                                border: `1px solid ${exp.accent}25`,
                                            }}
                                        >
                                            {exp.type}
                                        </span>
                                        <span className="text-text-muted text-xs font-mono">
                                            {exp.period}
                                        </span>
                                    </div>
                                </div>

                                {/* Bullets */}
                                <ul className="space-y-2">
                                    {exp.description.map((point) => (
                                        <li
                                            key={point}
                                            className="flex items-start gap-3 text-text-secondary text-sm"
                                        >
                                            <span
                                                className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                                                style={{ background: exp.accent }}
                                            />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}

                    {/* Education card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
                        className="relative pl-8 mt-6"
                    >
                        <div
                            className="absolute left-0 top-0 bottom-0 w-px"
                            style={{
                                background: "linear-gradient(to bottom, #0d9488, transparent)",
                            }}
                        />
                        <div
                            className="absolute left-0 top-6 w-2 h-2 rounded-full -translate-x-1/2"
                            style={{
                                background: "#0d9488",
                                boxShadow: "0 0 8px #0d9488",
                            }}
                        />
                        <div
                            className="glass-card rounded-2xl p-6"
                            style={{ borderColor: "rgba(13,148,136,0.15)" }}
                        >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-text-primary text-xl">
                                        B.Tech — Data Science
                                    </h3>
                                    <p
                                        className="font-semibold text-sm mt-0.5"
                                        style={{ color: "#5eead4" }}
                                    >
                                        Ramdeobaba College of Engineering and Management (RCOEM)
                                    </p>
                                    <p className="text-text-muted text-xs mt-1">Nagpur, India</p>
                                </div>
                                <div className="flex flex-col items-end gap-1.5">
                                    <span
                                        className="px-3 py-1 rounded-full text-xs font-medium"
                                        style={{
                                            background: "rgba(13,148,136,0.12)",
                                            color: "#0d9488",
                                            border: "1px solid rgba(13,148,136,0.2)",
                                        }}
                                    >
                                        Education
                                    </span>
                                    <span className="text-text-muted text-xs font-mono">
                                        2023 – 2027
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
