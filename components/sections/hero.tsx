"use client";

import Elias from "@/components/ui/elias-author-hero";
import type { EliasBook, EliasLetter } from "@/components/ui/elias-author-hero";
import { useLanguage } from "@/providers/language-provider";

const BOOKS: EliasBook[] = [
    {
        label: "AI / ML Healthcare",
        title: "ClinNutri-AI",
        coverLines: ["Clin", "Nutri", "AI"],
        topics: ["Python", "Gemini"],
        art: "sunrise",
        colors: { cover: "#171412", type: "#f6f4f0", spine: "#ff4829" },
        chapter: "Project 01",
        chapterTitle: "ClinNutri-AI",
        text: "Logistic Regression models across 6 micronutrients (86–90% accuracy) paired with Gemini 2.5 Flash dietary coaching.",
    },
    {
        label: "Full-Stack RAG",
        title: "SourceMind-RAG",
        coverLines: ["Source", "Mind", "RAG"],
        topics: ["React 19", "Qdrant"],
        art: "path",
        colors: { cover: "#171412", type: "#171412", spine: "#ff4829" },
        chapter: "Project 02",
        chapterTitle: "SourceMind-RAG",
        text: "Hybrid BM25 + Qdrant vector search, Neo4j graph memory, and SSE streaming citations across PDF, DOCX, and web URLs.",
    },
    {
        label: "Deep Learning",
        title: "VisionScribe-AI",
        coverLines: ["Vision", "Scribe", "AI"],
        topics: ["React", "Node.js"],
        art: "lamp",
        colors: { cover: "#171412", type: "#171412", spine: "#ff4829" },
        chapter: "Project 03",
        chapterTitle: "VisionScribe-AI",
        text: "Full-stack image captioning with React, Express JWT auth, MongoDB persistence, and a Python deep-learning server.",
    },
    {
        label: "NLP Analytics",
        title: "ResumeIQ-NLP",
        coverLines: ["Resume", "IQ", "NLP"],
        topics: ["spaCy", "MySQL"],
        art: "days",
        colors: { cover: "#171412", type: "#171412", spine: "#ff4829" },
        chapter: "Project 04",
        chapterTitle: "ResumeIQ-NLP",
        text: "Automated PDF resume parsing with spaCy & NLTK, role prediction, resume scoring, and Plotly admin analytics.",
    },
];

const LETTER: EliasLetter = {
    eyebrow: "Engineering Notes",
    greeting: "Dear tomorrow,",
    stamp: "Verified",
    postmark: "Amritsar",
    seal: "NS",
    sealing: "Dispatched",
    counter: "Note",
    messages: [
        "Build modular software systems that turn messy real-world data into reliable tools.",
        "Keep every model measurable, explainable, and grounded in first principles.",
        "Lead with clarity—from the codebase to the podium.",
    ],
};

export default function Hero() {
    const { content } = useLanguage();

    return (
        <div id="home">
            <Elias
                brand={{ name: "NOBLE", href: "#home" }}
                navStatus={{ label: "Amritsar", detail: "Software Engineer" }}
                navLinks={{
                    left: [
                        { label: "About", href: "#about" },
                        { label: "Stack", href: "#stack" },
                    ],
                    right: [
                        { label: "Projects", href: "#projects" },
                        { label: "Roadmap", href: "#roadmap" },
                    ],
                }}
                navCta={{ label: "Contact", href: "#contact" }}
                name={{ first: "Noble", last: "Singh" }}
                intro={{
                    roles: ["Software Engineer", "AI / ML", "B.Tech. GNDU"],
                    headline: ["Intelligent systems,", "built to last."],
                    description:
                        "Computer Engineering graduate (9.20 CGPA, 3rd University Rank) crafting modular software, predictive ML models, and data-driven applications.",
                }}
                books={BOOKS}
                bookCard={{
                    href: "#projects",
                    open: "Open",
                    close: "Close and show next project",
                    folio: "01",
                }}
                letter={LETTER}
                socialLinks={content.social}
            />
        </div>
    );
}
