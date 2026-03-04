"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const contactLinks = [
    {
        label: "Email",
        value: "pranavtapdiya2020@gmail.com",
        href: "mailto:pranavtapdiya2020@gmail.com",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        accent: "#7c3aed",
    },
    {
        label: "LinkedIn",
        value: "linkedin.com/in/pranavtapdiya",
        href: "https://linkedin.com/in/pranavtapdiya",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
        accent: "#0d9488",
    },
    {
        label: "GitHub",
        value: "github.com/pranavtapdiya",
        href: "https://github.com/pranavtapdiya",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
        ),
        accent: "#a78bfa",
    },
    {
        label: "Location",
        value: "Nagpur, Maharashtra, India",
        href: "https://maps.google.com/?q=Nagpur,Maharashtra,India",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        accent: "#f59e0b",
    },
];

interface FormState {
    name: string;
    email: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};
        if (!form.name.trim()) newErrors.name = "Name is required.";
        if (!form.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Enter a valid email address.";
        }
        if (!form.message.trim() || form.message.length < 10) {
            newErrors.message = "Message must be at least 10 characters.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setSubmitted(true);
            setForm({ name: "", email: "", message: "" });
        }
    };

    const inputClass =
        "w-full px-4 py-3 rounded-xl text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-200 focus:ring-2";
    const inputStyle = {
        background: "rgba(18,18,26,0.9)",
        border: "1px solid rgba(255,255,255,0.07)",
    };

    return (
        <section id="contact" className="py-24 relative">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 100%, rgba(124,58,237,0.06) 0%, transparent 60%)",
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
                        reach out
                    </span>
                    <h2 className="section-heading">Contact</h2>
                    <p className="section-subheading max-w-md">
                        Let&apos;s work together — contact me.
                    </p>
                    <div
                        className="w-12 h-1 rounded-full"
                        style={{ background: "linear-gradient(90deg, #7c3aed, #0d9488)" }}
                    />
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
                    {/* Left – links */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.55, delay: 0.1 }}
                        className="flex flex-col gap-4"
                    >
                        <p className="text-text-secondary leading-relaxed mb-2">
                            I&apos;m available for internships, collaborations, and interesting
                            projects. Drop me a message or reach out via any of the channels below.
                        </p>
                        {contactLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group"
                                style={{
                                    background: "rgba(18,18,26,0.8)",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.borderColor = `${link.accent}30`;
                                    (e.currentTarget as HTMLElement).style.transform = "translateX(4px)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                                    (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
                                }}
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                                    style={{ background: `${link.accent}15`, color: link.accent }}
                                >
                                    {link.icon}
                                </div>
                                <div>
                                    <p className="text-text-muted text-xs mb-0.5">{link.label}</p>
                                    <p className="text-text-primary text-sm font-medium">{link.value}</p>
                                </div>
                            </a>
                        ))}
                    </motion.div>

                    {/* Right – form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.55, delay: 0.2 }}
                    >
                        {submitted ? (
                            <div
                                className="h-full flex flex-col items-center justify-center gap-4 p-8 rounded-2xl text-center"
                                style={{
                                    background: "rgba(13,148,136,0.08)",
                                    border: "1px solid rgba(13,148,136,0.2)",
                                }}
                            >
                                <div className="text-5xl">✅</div>
                                <h3 className="font-bold text-text-primary text-xl">Message Sent!</h3>
                                <p className="text-text-secondary text-sm">
                                    Thanks for reaching out. I&apos;ll get back to you soon.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="btn-outline text-sm"
                                >
                                    Send another
                                </button>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="glass-card rounded-2xl p-6 space-y-4"
                                noValidate
                            >
                                {/* Name */}
                                <div>
                                    <label className="block text-xs text-text-muted mb-1.5 font-medium">
                                        Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        placeholder="Your name"
                                        className={`${inputClass} ${errors.name ? "ring-2 ring-red-500/50" : ""}`}
                                        style={inputStyle}
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    />
                                    {errors.name && (
                                        <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-xs text-text-muted mb-1.5 font-medium">
                                        Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        placeholder="you@example.com"
                                        className={`${inputClass} ${errors.email ? "ring-2 ring-red-500/50" : ""}`}
                                        style={inputStyle}
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                    {errors.email && (
                                        <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                                    )}
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="block text-xs text-text-muted mb-1.5 font-medium">
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        rows={5}
                                        placeholder="Tell me about your project or idea..."
                                        className={`${inputClass} resize-none ${errors.message ? "ring-2 ring-red-500/50" : ""}`}
                                        style={inputStyle}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    />
                                    {errors.message && (
                                        <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                                    )}
                                </div>

                                <button
                                    id="contact-submit"
                                    type="submit"
                                    className="btn-primary w-full justify-center"
                                >
                                    Send Message
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
