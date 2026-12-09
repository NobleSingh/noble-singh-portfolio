"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";
import { useLenis } from "@/providers/smooth-scroll-provider";
import { BlurReveal } from "@/components/effects/blur-reveal";
import { sanitizePhone } from "@/lib/utils";
import KilnWordmarkFooter from "@/components/ui/kiln-wordmark-footer";
import { PaperPlane, type PaperPlaneData } from "@/components/ui/paper-plane";

export default function Contact() {
    const { content, dict } = useLanguage();
    const lenis = useLenis();

    return (
        <section className="relative pt-20 md:pt-28 xl:pt-36 bg-background overflow-hidden border-t border-border/50">

            <div className="container mx-auto px-container relative z-10 mb-16 sm:mb-24 xl:mb-28">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">

                    <div className="lg:col-span-6 flex flex-col">
                        <div className="flex flex-col gap-4 mb-10 lg:mb-12">
                            <BlurReveal>
                                <span className="title-counter">
                                    [005]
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
                    </div>

                    <div className="lg:col-span-6 flex justify-center lg:justify-center">
                        <div className="w-full max-w-[350px]">
                            <PaperPlane
                                to="Noble"
                                accent="#ff4829"
                                watermark={false}
                                placeholder="Write a message — an opportunity, a project idea, or a hello…"
                                onSubmit={(data: PaperPlaneData) => {
                                    const subject = encodeURIComponent(
                                        `Portfolio inquiry from ${data.name || data.email}`
                                    );
                                    const body = encodeURIComponent(
                                        `${data.message}\n\nFrom: ${data.name || "Visitor"} (${data.email})`
                                    );
                                    window.location.href = `mailto:${content.contact.email}?subject=${subject}&body=${body}`;
                                }}
                            />
                        </div>
                    </div>

                </div>
            </div>

            <div className="container mx-auto px-container pb-20 sm:pb-10">
                <KilnWordmarkFooter
                    className="rounded-2xl md:rounded-3xl shadow-2xl"
                    brand="Noble Singh"
                    wordmark="noble singh"
                    motto={["Intelligent systems,", "built to last"]}
                    address={[
                        content.contact.location,
                        `↳ ${content.contact.phone}`,
                        content.contact.email,
                    ]}
                    navigation={[
                        [
                            { label: dict.nav.home, href: "#home" },
                            { label: dict.nav.about, href: "#about" },
                        ],
                        [
                            { label: dict.nav.stack, href: "#stack" },
                            { label: dict.nav.projects, href: "#projects" },
                        ],
                        [
                            { label: dict.nav.roadmap, href: "#roadmap" },
                            { label: dict.nav.contact, href: "#contact" },
                        ],
                    ]}
                    socials={[content.social]}
                    year={2026}
                    registry="Software Engineer — B.Tech. Computer Engineering (GNDU)"
                    legal={[{ label: dict.allRightsReserved, href: "#home" }]}
                    surface="#ff4829"
                    deep="#d9381c"
                    ink="#171412"
                    paper="#f6f4f0"
                    onBackToTop={() => {
                        if (lenis) {
                            lenis.scrollTo(0);
                        } else {
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                    }}
                />
            </div>
        </section>
    );
}
