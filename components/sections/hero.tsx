"use client";

import Elias from "@/components/ui/elias-author-hero";
import type { EliasBook, EliasLetter } from "@/components/ui/elias-author-hero";
import { useLanguage } from "@/providers/language-provider";

const BOOKS: EliasBook[] = [
    {
        label: "Would you like to read?",
        title: "Thinking, Fast and Slow",
        coverLines: ["Thinking,", "Fast and", "Slow"],
        topics: ["Daniel Kahneman"],
        art: "sunrise",
        colors: { cover: "#F5EFE6", type: "#171412", spine: "#ff4829" },
        chapter: "Famous Quote",
        chapterTitle: "Thinking, Fast and Slow",
        coverImage: "/books/thinking-fast-and-slow.jpg",
        text: "“Nothing in life is as important as you think it is, while you are thinking about it.”",
    },
    {
        label: "Would you like to read?",
        title: "Lean In",
        coverLines: ["Lean", "In"],
        topics: ["Sheryl Sandberg"],
        art: "path",
        colors: { cover: "#1E3A5F", type: "#f6f4f0", spine: "#ff4829" },
        chapter: "Famous Quote",
        chapterTitle: "Lean In",
        coverImage: "/books/lean-in.jpg",
        text: "“What would you do if you weren’t afraid? Leadership is about making others better as a result of your presence.”",
    },
    {
        label: "Would you like to read?",
        title: "The 7 Habits of Highly Effective People",
        coverLines: ["The 7", "Habits"],
        topics: ["Stephen R. Covey"],
        art: "lamp",
        colors: { cover: "#2B2623", type: "#f6f4f0", spine: "#ff4829" },
        chapter: "Famous Quote",
        chapterTitle: "The 7 Habits",
        coverImage: "/books/the-7-habits.jpg",
        text: "“Between stimulus and response there is a space. In that space is our power to choose our response.”",
    },
    {
        label: "Would you like to read?",
        title: "Mindset: The New Psychology of Success",
        coverLines: ["Mindset"],
        topics: ["Carol S. Dweck"],
        art: "days",
        colors: { cover: "#ffffff", type: "#171412", spine: "#ff4829" },
        chapter: "Famous Quote",
        chapterTitle: "Mindset",
        coverImage: "/books/mindset.jpg",
        text: "“Becoming is better than being. In a growth mindset, challenges are exciting rather than threatening.”",
    },
    {
        label: "Would you like to read?",
        title: "Success Lessons from Steve Jobs",
        coverLines: ["Steve", "Jobs"],
        topics: ["Innovation & Craft"],
        art: "sunrise",
        colors: { cover: "#171412", type: "#f6f4f0", spine: "#ff4829" },
        chapter: "Famous Quote",
        chapterTitle: "Success Lessons",
        coverImage: "/books/success-lessons-steve-jobs.jpg",
        text: "“The only way to be truly satisfied is to do what you believe is great work. Stay hungry. Stay foolish.”",
    },
    {
        label: "Would you like to read?",
        title: "Sociology: Themes and Perspectives",
        coverLines: ["Sociology"],
        topics: ["Haralambos & Holborn"],
        art: "path",
        colors: { cover: "#233B5D", type: "#f6f4f0", spine: "#ff4829" },
        chapter: "Famous Quote",
        chapterTitle: "Sociology",
        coverImage: "/books/sociology-themes-perspectives.jpg",
        text: "“Sociology teaches us to look beyond everyday routines and see how culture, institutions, and human agency shape one another.”",
    },
    {
        label: "Would you like to read?",
        title: "Public Speaking for College & Career",
        coverLines: ["Public", "Speaking"],
        topics: ["Hamilton Gregory"],
        art: "lamp",
        colors: { cover: "#7C2D26", type: "#f6f4f0", spine: "#ff4829" },
        chapter: "Famous Quote",
        chapterTitle: "Public Speaking",
        coverImage: "/books/public-speaking-college-career.jpg",
        text: "“Effective speaking is not about perfection—it is about preparation, authentic connection, and purposeful clarity.”",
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
                    href: "#philosophy",
                    open: "Open",
                    close: "Close and show next book",
                    folio: "01",
                }}
                letter={LETTER}
                socialLinks={content.social}
            />
        </div>
    );
}
