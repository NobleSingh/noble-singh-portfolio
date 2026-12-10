'use client';

import BookCarousel3D, { type Book } from '@/components/ui/3-d-book-carousel-reading-mode';
import { BlurReveal } from '@/components/effects/blur-reveal';
import { useLanguage } from '@/providers/language-provider';

const CURATED_BOOKS: Book[] = [
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    category: 'Behavioral Psychology',
    note: '“Nothing in life is as important as you think it is, while you are thinking about it. Intelligence is not only the ability to reason; it is also the ability to find relevant material in memory and to deploy attention when needed.”',
    color: '#F5EFE6',
    textColor: '#171412',
    spineW: 52,
    h: 360,
    img: '/books/thinking-fast-and-slow.jpg',
  },
  {
    title: 'Lean In: Women, Work, and the Will to Lead',
    author: 'Sheryl Sandberg',
    category: 'Leadership',
    note: '“What would you do if you weren’t afraid? Leadership is about making others better as a result of your presence and making sure that impact lasts in your absence.”',
    color: '#1E3A5F',
    textColor: '#f6f4f0',
    spineW: 40,
    h: 340,
    rotZ: -1.5,
    img: '/books/lean-in.jpg',
  },
  {
    title: 'The 7 Habits of Highly Effective People',
    author: 'Stephen R. Covey',
    category: 'Personal Effectiveness',
    note: '“Between stimulus and response there is a space. In that space is our power to choose our response. In our response lies our growth and our freedom.”',
    color: '#2B2623',
    textColor: '#f6f4f0',
    spineW: 50,
    h: 365,
    img: '/books/the-7-habits.jpg',
  },
  {
    title: 'Mindset: The New Psychology of Success',
    author: 'Carol S. Dweck',
    category: 'Growth & Learning',
    note: '“Becoming is better than being. In a growth mindset, challenges are exciting rather than threatening—every effort stretches your ability to learn and adapt.”',
    color: '#ff4829',
    textColor: '#f6f4f0',
    spineW: 44,
    h: 350,
    isMain: true,
    img: '/books/mindset.jpg',
  },
  {
    title: 'Success Lessons from Steve Jobs',
    author: 'Steve Jobs',
    category: 'Innovation & Craft',
    note: '“Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work. Stay hungry. Stay foolish.”',
    color: '#171412',
    textColor: '#f6f4f0',
    spineW: 36,
    h: 335,
    img: '/books/success-lessons-steve-jobs.jpg',
  },
  {
    title: 'Sociology: Themes and Perspectives',
    author: 'Haralambos & Holborn',
    category: 'Sociology',
    note: '“Sociology teaches us to look beyond the surface of everyday routines and see how culture, institutions, and human agency continually shape one another.”',
    color: '#233B5D',
    textColor: '#f6f4f0',
    spineW: 60,
    h: 370,
    rotZ: 1.5,
    img: '/books/sociology-themes-perspectives.jpg',
  },
  {
    title: 'Public Speaking for College & Career',
    author: 'Hamilton Gregory',
    category: 'Communication',
    note: '“Effective speaking is not about perfection—it is about preparation, authentic connection with your audience, and turning nervous energy into purposeful clarity.”',
    color: '#7C2D26',
    textColor: '#f6f4f0',
    spineW: 46,
    h: 345,
    img: '/books/public-speaking-college-career.jpg',
  },
];

export default function Bookshelf() {
  const { dict } = useLanguage();

  return (
    <section className="relative bg-background overflow-hidden py-24 md:py-32 xl:py-40 border-t border-border/50">
      <div className="container mx-auto px-container max-w-6xl relative z-10">
        <div className="flex flex-col items-center text-center gap-4 mb-10 md:mb-14">
          <BlurReveal>
            <span className="title-counter">[005]</span>
          </BlurReveal>

          <BlurReveal>
            <h2 className="title">{dict.title.bookshelf ?? 'Bookshelf'}</h2>
          </BlurReveal>

          <BlurReveal>
            <p className="text-base sm:text-lg mt-2 max-w-xl italic font-medium tracking-tight text-foreground/60">
              {dict.bookshelfDescription ??
                'Books on psychology, leadership, sociology, and communication that shape how I think, lead, and build.'}
            </p>
          </BlurReveal>

          <BlurReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-foreground/45">
              Drag or click a spine · Click centered cover to open reading mode
            </p>
          </BlurReveal>
        </div>

        <div className="relative w-full rounded-2xl border border-border/60 bg-background/70">
          <BookCarousel3D books={CURATED_BOOKS} initialIndex={3} />
        </div>
      </div>
    </section>
  );
}
