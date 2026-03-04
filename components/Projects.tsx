"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
    {
        title: "Echovision",
        description:
            "Assistive Android app for blind and deaf users using AI audio-visual conversion — visual-to-audio and audio-to-text in real time.",
        tech: ["Kotlin", "AI APIs", "Android"],
        icon: "👁️",
        accent: "#7c3aed",
        github: "https://github.com/pranavtapdiya",
    },
    {
        title: "Train Chat",
        description:
            "Real-time railway social app where passengers in the same train can communicate. Built with Firebase for instant messaging.",
        tech: ["Kotlin", "Firebase", "Android"],
        icon: "🚂",
        accent: "#0d9488",
        github: "https://github.com/pranavtapdiya",
    },
    {
        title: "Smart Air Pollution Monitor",
        description:
            "Real-time pollution tracking system designed for smart-city integration with live sensor data processing and dashboards.",
        tech: ["IoT", "Data Processing", "Python"],
        icon: "🌿",
        accent: "#a78bfa",
        github: "https://github.com/pranavtapdiya",
    },
    {
        title: "Club Finder App",
        description:
            "Android application helping students discover and join college clubs with structured UI flows and clean navigation.",
        tech: ["Kotlin", "Android", "Structured UI"],
        icon: "🎯",
        accent: "#5eead4",
        github: "https://github.com/pranavtapdiya",
    },
];

function ProjectCard({
    project,
    index,
}: {
    project: (typeof projects)[0];
    index: number;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 36 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
            className="project-card group flex flex-col h-full"
        >
            {/* Top accent bar */}
            <div
                className="h-0.5 w-full rounded-t-2xl transition-all duration-300 group-hover:h-1"
                style={{
                    background: `linear-gradient(90deg, ${project.accent}, transparent)`,
                }}
            />

            <div className="p-6 flex flex-col flex-1">
                {/* Icon + title */}
                <div className="flex items-start justify-between mb-4">
                    <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                        style={{ background: `${project.accent}18` }}
                    >
                        {project.icon}
                    </div>
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                        style={{
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.08)",
                        }}
                        aria-label={`GitHub link for ${project.title}`}
                    >
                        <svg
                            className="w-4 h-4 text-text-muted group-hover:text-text-secondary transition-colors"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                    </a>
                </div>

                <h3 className="font-bold text-text-primary text-lg mb-2 group-hover:text-white transition-colors">
                    {project.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed flex-1 mb-5">
                    {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                        <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-xs font-medium"
                            style={{
                                background: `${project.accent}12`,
                                color: project.accent,
                                border: `1px solid ${project.accent}25`,
                            }}
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="projects" className="py-24 relative">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at 100% 50%, rgba(124,58,237,0.04) 0%, transparent 60%)",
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
                    <span className="text-xs font-mono text-accent-light mb-3 tracking-widest uppercase">
                        portfolio
                    </span>
                    <h2 className="section-heading">Selected Projects</h2>
                    <p className="section-subheading max-w-md">
                        Real systems built to solve real problems.
                    </p>
                    <div
                        className="w-12 h-1 rounded-full"
                        style={{ background: "linear-gradient(90deg, #7c3aed, #0d9488)" }}
                    />
                </motion.div>

                <div className="grid sm:grid-cols-2 gap-5">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.title} project={project} index={i} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-center mt-10"
                >
                    <a
                        href="https://github.com/pranavtapdiya"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        View all on GitHub
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
