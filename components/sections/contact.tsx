"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";
import { BlurReveal } from "@/components/effects/blur-reveal";
import { sanitizePhone } from "@/lib/utils";
import { PaperPlane, type PaperPlaneData } from "@/components/ui/paper-plane";

export default function Contact() {
    const { content, dict } = useLanguage();
    const [sendStatus, setSendStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

    return (
        <section className="relative pt-20 md:pt-28 xl:pt-36 bg-background overflow-hidden border-t border-border/50">

            <div className="container mx-auto px-container relative z-10 mb-16 sm:mb-20">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">

                    <div className="lg:col-span-6 flex flex-col">
                        <div className="flex flex-col gap-4 mb-10 lg:mb-12">
                            <BlurReveal>
                                <span className="title-counter">
                                    [006]
                                </span>
                            </BlurReveal>

                            <BlurReveal>
                                <h2 className="title">
                                    {dict.title.contact}
                                </h2>
                            </BlurReveal>
                            <BlurReveal>
                                <p className="text-base sm:text-lg mt-2 max-w-lg italic font-medium tracking-tight text-foreground/60">
                                    {dict.contactIntroText}
                                </p>
                            </BlurReveal>
                        </div>

                        <div className="flex flex-col border-t border-border/50">
                            <BlurReveal>
                                <a
                                    href={`mailto:${content.contact.email}`}
                                    className="group flex items-center justify-between py-5 border-b border-border/50 transition-all duration-500 hover:px-3"
                                >
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
                                            {dict.sendEmail}
                                        </span>
                                        <span className="text-lg sm:text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                                            {content.contact.email}
                                        </span>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </a>
                            </BlurReveal>

                            <BlurReveal>
                                <a
                                    href={`tel:${sanitizePhone(content.contact.phone)}`}
                                    className="group flex items-center justify-between py-5 border-b border-border/50 transition-all duration-500 hover:px-3"
                                >
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
                                            {dict.directLine}
                                        </span>
                                        <span className="text-lg sm:text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                                            {content.contact.phone}
                                        </span>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </a>
                            </BlurReveal>

                            <BlurReveal>
                                <div className="flex flex-col gap-1 py-5 border-b border-border/50">
                                    <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
                                        Location
                                    </span>
                                    <span className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                                        {content.contact.location}
                                    </span>
                                </div>
                            </BlurReveal>
                        </div>

                        {/* Three custom theme-matched social buttons */}
                        <BlurReveal>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                {content.social.slice(0, 3).map((item) => {
                                    const isMailto = item.href.startsWith("mailto:");
                                    return (
                                        <a
                                            key={item.label}
                                            href={item.href}
                                            target={isMailto ? undefined : "_blank"}
                                            rel={isMailto ? undefined : "noopener noreferrer"}
                                            className="group inline-flex items-center gap-3 rounded-full border border-foreground/20 bg-background pl-4 pr-1.5 py-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                                        >
                                            <span>{item.label}</span>
                                            <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-background transition-transform duration-300 group-hover:scale-105">
                                                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                            </span>
                                        </a>
                                    );
                                })}
                            </div>
                        </BlurReveal>
                    </div>

                    <div className="lg:col-span-6 flex justify-center lg:justify-center">
                        <div className="w-full max-w-[350px]">
                            <PaperPlane
                                to="Noble"
                                accent="#ff4829"
                                watermark={false}
                                placeholder="Write a message — an opportunity, a project idea, or a hello…"
                                onSubmit={async (data: PaperPlaneData) => {
                                    setSendStatus(null);
                                    try {
                                        const res = await fetch("/api/contact", {
                                            method: "POST",
                                            headers: { "Content-Type": "application/json" },
                                            body: JSON.stringify(data),
                                        });
                                        const json = (await res.json().catch(() => ({}))) as { error?: string };
                                        if (!res.ok) {
                                            setSendStatus({
                                                type: "error",
                                                text: json.error || "Could not send message. Please email directly.",
                                            });
                                            return;
                                        }
                                        setSendStatus({
                                            type: "success",
                                            text: "Message delivered straight to Noble's inbox.",
                                        });
                                    } catch {
                                        setSendStatus({
                                            type: "error",
                                            text: "Network error while sending. Please email directly.",
                                        });
                                    }
                                }}
                            />
                            {sendStatus && (
                                <p
                                    role="status"
                                    className={`mt-3 text-center text-xs font-mono ${
                                        sendStatus.type === "error"
                                            ? "text-primary"
                                            : "text-foreground/70"
                                    }`}
                                >
                                    {sendStatus.text}
                                </p>
                            )}
                        </div>
                    </div>

                </div>
            </div>

            <div className="container mx-auto px-container border-t border-border/50 py-6">
                <p className="text-center text-xs font-mono uppercase tracking-[0.18em] text-foreground/60">
                    © 2026 Noble Singh — {dict.allRightsReserved}
                </p>
            </div>
        </section>
    );
}
