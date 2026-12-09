"use client";

import { useMemo } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";
import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";
import { BlurReveal } from "@/components/effects/blur-reveal";
import { RichText } from "@/lib/markdown";
import type { ProjectItem } from "@/types/project";

export default function Projects() {
    const { content, dict } = useLanguage();
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === "dark";

    const items: ArcItem[] = useMemo(
        () =>
            (content.projects as ProjectItem[]).map((project) => ({
                image: project.image,
                title: project.title,
                caption: `${project.category} · ${project.year} — ${project.description.split("\n")[0]}`,
                href: project.repo || project.demo || "https://github.com",
            })),
        [content.projects]
    );

    return (
        <div className="relative bg-background text-foreground">
            <ArcGallery
                items={items}
                loop={false}
                scrollDriven={true}
                ratio={1.77}
                curve={1}
                split={1}
                parallax={0.5}
                accent={isDark ? "#f6f4f0" : "#171412"}
                ink={isDark ? "rgba(246,244,240,0.68)" : "#77716e"}
                titleWeight={600}
                captionWeight={400}
                cursor={
                    <span className="flex h-16 w-16 items-center justify-center gap-0.5 rounded-full bg-primary text-[11px] font-semibold uppercase tracking-wider text-primary-foreground shadow-[0_16px_36px_-12px_rgba(23,20,18,0.45)]">
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                }
            >
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 container mx-auto px-container pt-8 md:pt-10">
                    <div className="flex flex-col gap-1.5 max-w-xl">
                        <BlurReveal>
                            <span className="title-counter">[003]</span>
                        </BlurReveal>
                        <BlurReveal>
                            <h2 className="title">{dict.title.projects}</h2>
                        </BlurReveal>
                        <BlurReveal>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                <RichText>{dict.projectsIntro}</RichText>
                            </p>
                        </BlurReveal>
                    </div>
                </div>
            </ArcGallery>
        </div>
    );
}
