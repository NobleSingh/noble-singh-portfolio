import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface NotFoundContentProps {
    dict: {
        notFound: {
            title: string;
            description: string;
            goHome: string;
        };
    };
}

export function NotFoundContent({ dict }: NotFoundContentProps) {
    return (
        <div className="min-h-svh w-full bg-background text-foreground flex flex-col justify-between px-container py-6 sm:py-8">
            <header className="mx-auto w-full max-w-[1440px] flex items-center justify-between gap-4">
                <Link
                    href="/en"
                    className="font-sans text-2xl sm:text-3xl font-black tracking-[-0.045em] uppercase text-primary transition-opacity hover:opacity-80"
                >
                    NOBLE
                </Link>

                <p className="hidden sm:inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden />
                    Amritsar
                    <span className="text-primary" aria-hidden>·</span>
                    <span className="text-foreground">Software Engineer</span>
                </p>

                <Link
                    href="/en"
                    className="text-xs font-medium uppercase tracking-[0.14em] text-foreground hover:text-primary transition-colors"
                >
                    Home
                </Link>
            </header>

            <main className="mx-auto w-full max-w-[1440px] py-16 sm:py-24 flex flex-col items-start">
                <span className="title-counter mb-4">[404]</span>

                <h1 className="font-sans font-black uppercase tracking-tighter leading-[0.86] text-[clamp(4.5rem,18vw,13rem)] text-primary select-none">
                    404
                </h1>

                <h2 className="title mt-3 sm:mt-4">
                    {dict.notFound.title}
                </h2>

                <hr className="w-14 h-[2px] bg-primary border-0 my-6 sm:my-8" />

                <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed max-w-md mb-8 sm:mb-10">
                    {dict.notFound.description}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                    <Link
                        href="/en"
                        className="group inline-flex h-12 items-center gap-3.5 rounded-full border border-foreground/35 pl-5 pr-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                    >
                        <span>{dict.notFound.goHome}</span>
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-105">
                            <ArrowUpRight className="h-4 w-4" />
                        </span>
                    </Link>

                    <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                        <Link href="/en#projects" className="hover:text-foreground transition-colors">
                            Projects
                        </Link>
                        <span className="text-primary" aria-hidden>/</span>
                        <Link href="/en#about" className="hover:text-foreground transition-colors">
                            About
                        </Link>
                        <span className="text-primary" aria-hidden>/</span>
                        <Link href="/en#contact" className="hover:text-foreground transition-colors">
                            Contact
                        </Link>
                    </div>
                </div>
            </main>

            <footer className="mx-auto w-full max-w-[1440px] flex items-center justify-between border-t border-border pt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                <span>© 2026 Noble Singh</span>
                <span>Software Engineer</span>
            </footer>
        </div>
    );
}
