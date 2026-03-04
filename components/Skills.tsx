"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
    {
        category: "Programming",
        icon: "⌨️",
        color: "#7c3aed",
        skills: ["Python", "Java", "Kotlin", "SQL"],
    },
    {
        category: "Web & Mobile",
        icon: "📱",
        color: "#0d9488",
        skills: ["React", "Next.js", "Tailwind CSS", "Android (Kotlin)"],
    },
    {
        category: "AI / ML",
        icon: "🤖",
        color: "#a78bfa",
        skills: [
            "Generative AI",
            "Prompt Engineering",
            "OpenCV",
            "ML Fundamentals",
        ],
    },
    {
        category: "Tools",
        icon: "🛠️",
        color: "#5eead4",
        skills: ["Git & GitHub", "Android Studio", "Figma", "Vercel"],
    },
];

function SkillGroup({
    group,
    index,
}: {
    group: (typeof skillGroups)[0];
    index: number;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            className="glass-card rounded-2xl p-6"
            style={{ borderColor: `${group.color}18` }}
        >
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: `${group.color}15` }}
                >
                    {group.icon}
                </div>
                <div>
                    <h3 className="font-semibold text-text-primary text-sm">
                        {group.category}
                    </h3>
                    <p className="text-text-muted text-xs">{group.skills.length} skills</p>
                </div>
            </div>

            {/* Skills list */}
            <div className="flex flex-col gap-2">
                {group.skills.map((skill, i) => (
                    <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{
                            duration: 0.35,
                            delay: index * 0.1 + i * 0.06 + 0.2,
                            ease: "easeOut",
                        }}
                        className="skill-card flex items-center gap-3"
                    >
                        <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: group.color }}
                        />
                        <span className="text-text-secondary text-sm">{skill}</span>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}

export default function Skills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="skills" className="py-24 relative">
            {/* Subtle bg gradient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 100%, rgba(13,148,136,0.04) 0%, transparent 60%)",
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
                        technologies
                    </span>
                    <h2 className="section-heading">Skills &amp; Technologies</h2>
                    <p className="section-subheading max-w-md">
                        Tools and languages I use to build practical systems.
                    </p>
                    <div
                        className="w-12 h-1 rounded-full"
                        style={{
                            background: "linear-gradient(90deg, #7c3aed, #0d9488)",
                        }}
                    />
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {skillGroups.map((group, i) => (
                        <SkillGroup key={group.category} group={group} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
