"use client";

import { motion, useReducedMotion } from "framer-motion";

const QUOTE_WORDS = [
    { text: "Every", accent: false },
    { text: "challenge", accent: false },
    { text: "is", accent: false },
    { text: "an", accent: false },
    { text: "opportunity", accent: false },
    { text: "to", accent: false },
    { text: "learn,", accent: true },
    { text: "adapt", accent: true },
    { text: "and", accent: false },
    { text: "emerge", accent: false },
    { text: "a", accent: false },
    { text: "little", accent: false },
    { text: "stronger.", accent: true },
];

export default function QuoteSection() {
    const prefersReduced = useReducedMotion();

    return (
        <section className="relative bg-background overflow-hidden py-20 md:py-28 border-t border-border/50">
            <div className="container mx-auto px-container max-w-3xl relative z-10">
                <div className="flex flex-col items-center text-center">
                    <motion.span
                        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[11px] font-mono uppercase tracking-[0.24em] text-foreground/45 mb-6"
                    >
                        [005] · Guiding Thought
                    </motion.span>

                    <motion.div
                        initial={prefersReduced ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h-px w-12 bg-primary/70 origin-center mb-7"
                    />

                    <blockquote className="text-xl sm:text-2xl md:text-[1.75rem] font-medium leading-relaxed tracking-tight text-foreground/90">
                        <span className="text-primary/80 mr-1.5 font-serif">“</span>
                        {QUOTE_WORDS.map((word, idx) => (
                            <motion.span
                                key={`${word.text}-${idx}`}
                                initial={
                                    prefersReduced
                                        ? false
                                        : { opacity: 0, y: 10, filter: "blur(4px)" }
                                }
                                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{
                                    duration: 0.55,
                                    delay: prefersReduced ? 0 : idx * 0.045,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className={`inline-block mr-[0.28em] ${
                                    word.accent
                                        ? "text-primary italic font-semibold"
                                        : ""
                                }`}
                            >
                                {word.text}
                            </motion.span>
                        ))}
                        <span className="text-primary/80 font-serif">”</span>
                    </blockquote>

                    <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                            duration: 0.6,
                            delay: prefersReduced ? 0 : 0.65,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        className="mt-7 flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-foreground/50"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        <span>Noble Singh</span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
