"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLinkClick = () => setIsOpen(false);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "border-b border-border backdrop-blur-xl"
                    : "border-b border-transparent"
                }`}
            style={{
                background: scrolled
                    ? "rgba(10, 10, 15, 0.92)"
                    : "transparent",
            }}
        >
            <nav className="section-container flex items-center justify-between h-16">
                {/* Logo */}
                <a
                    href="#home"
                    className="flex items-center gap-2 font-bold text-lg transition-opacity hover:opacity-80"
                >
                    <span className="gradient-text font-mono text-xl">PT</span>
                    <span className="text-text-primary hidden sm:block text-sm font-medium">
                        Pranav Tapdiya
                    </span>
                </a>

                {/* Desktop Nav */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="nav-link">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTA */}
                <a
                    href="mailto:pranav@example.com"
                    className="hidden md:inline-flex btn-primary text-xs px-4 py-2"
                >
                    Hire Me
                </a>

                {/* Hamburger */}
                <button
                    id="mobile-menu-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-surface transition-colors"
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                >
                    <span
                        className={`block h-0.5 w-5 bg-text-primary rounded transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""
                            }`}
                    />
                    <span
                        className={`block h-0.5 w-5 bg-text-primary rounded transition-all duration-300 ${isOpen ? "opacity-0" : ""
                            }`}
                    />
                    <span
                        className={`block h-0.5 w-5 bg-text-primary rounded transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""
                            }`}
                    />
                </button>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="md:hidden overflow-hidden border-b border-border"
                        style={{ background: "rgba(10, 10, 15, 0.98)" }}
                    >
                        <ul className="section-container py-4 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={handleLinkClick}
                                        className="block px-3 py-2.5 rounded-lg text-text-secondary text-sm font-medium hover:text-text-primary hover:bg-surface transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                            <li className="pt-2">
                                <a
                                    href="mailto:pranav@example.com"
                                    onClick={handleLinkClick}
                                    className="btn-primary w-full justify-center text-xs"
                                >
                                    Hire Me
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
