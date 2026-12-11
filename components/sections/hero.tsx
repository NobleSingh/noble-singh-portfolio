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
        text: "Predicts micronutrient deficiencies across 6 vitamins (86–90% accuracy) paired with Gemini 2.5 Flash dietary coaching.",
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
        label: "Digital Library",
        title: "PageVault-Library",
        coverLines: ["Page", "Vault", "Library"],
        topics: ["Spring Boot", "Angular"],
        art: "lamp",
        colors: { cover: "#171412", type: "#171412", spine: "#ff4829" },
        chapter: "Project 03",
        chapterTitle: "PageVault-Library",
        text: "Self-hosted digital book library, PDF/EPUB reader, and metadata manager with smart shelves and multi-device sync.",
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
    {
        label: "Time-Series ML",
        title: "StockPulse-Prophet",
        coverLines: ["Stock", "Pulse", "Prophet"],
        topics: ["Prophet", "Flask"],
        art: "sunrise",
        colors: { cover: "#171412", type: "#171412", spine: "#ff4829" },
        chapter: "Project 05",
        chapterTitle: "StockPulse-Prophet",
        text: "Real-time 30-day stock price forecasting web application powered by Facebook Prophet, Python, and Flask.",
    },
    {
        label: "E-Commerce UI",
        title: "ShopCraft-Storefront",
        coverLines: ["Shop", "Craft", "Store"],
        topics: ["HTML5", "JS"],
        art: "path",
        colors: { cover: "#171412", type: "#171412", spine: "#ff4829" },
        chapter: "Project 06",
        chapterTitle: "ShopCraft-Storefront",
        text: "Responsive multi-page e-commerce storefront featuring product catalogs, interactive JavaScript cart, and checkout flows.",
    },
    {
        label: "Desktop System",
        title: "CampusCore-Java",
        coverLines: ["Campus", "Core", "Java"],
        topics: ["Java", "MySQL"],
        art: "lamp",
        colors: { cover: "#171412", type: "#171412", spine: "#ff4829" },
        chapter: "Project 07",
        chapterTitle: "CampusCore-Java",
        text: "Java Swing desktop system for student records, lecturer directories, academic scores, and library catalogs.",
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
