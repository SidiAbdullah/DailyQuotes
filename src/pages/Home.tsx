import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Heart,
  Lightbulb,
  Sparkles,
  Compass,
  Target,
} from "lucide-react";

import FeaturedQuote from "../components/quotes/FeaturedQuote";
import QuoteCard from "../components/quotes/QuoteCard";
import { useLanguage } from "../hooks/useLanguage";

const quotes = [
  {
    id: 1,
    quote: "The only way to do great work is to love what you do.",
    translatedQuote: "الطريقة الوحيدة لإنجاز عمل عظيم هي أن تحب ما تفعله.",
    author: "Steve Jobs",
    category: "Motivation",
    translatedCategory: "التحفيز",
  },
  {
    id: 2,
    quote: "Life is what happens when you're busy making other plans.",
    translatedQuote: "الحياة هي ما يحدث بينما أنت مشغول بوضع خطط أخرى.",
    author: "John Lennon",
    category: "Life",
    translatedCategory: "الحياة",
  },
  {
    id: 3,
    quote: "Knowing yourself is the beginning of all wisdom.",
    translatedQuote: "معرفة نفسك هي بداية كل حكمة.",
    author: "Aristotle",
    category: "Wisdom",
    translatedCategory: "الحكمة",
  },
  {
    id: 4,
    quote: "Success is not final, failure is not fatal.",
    translatedQuote: "النجاح ليس نهائيًا، والفشل ليس قاتلًا.",
    author: "Winston Churchill",
    category: "Success",
    translatedCategory: "النجاح",
  },
  {
    id: 5,
    quote:
      "The future belongs to those who believe in the beauty of their dreams.",
    translatedQuote: "المستقبل ملك لأولئك الذين يؤمنون بجمال أحلامهم.",
    author: "Eleanor Roosevelt",
    category: "Dreams",
    translatedCategory: "الأحلام",
  },
  {
    id: 6,
    quote: "It always seems impossible until it's done.",
    translatedQuote: "يبدو الأمر مستحيلًا دائمًا حتى يتم إنجازه.",
    author: "Nelson Mandela",
    category: "Courage",
    translatedCategory: "الشجاعة",
  },
];

const categories = [
  {
    name: "Life",
    arabicName: "الحياة",
    slug: "life",
    icon: Compass,
  },
  {
    name: "Wisdom",
    arabicName: "الحكمة",
    slug: "wisdom",
    icon: Lightbulb,
  },
  {
    name: "Love",
    arabicName: "الحب",
    slug: "love",
    icon: Heart,
  },
  {
    name: "Motivation",
    arabicName: "التحفيز",
    slug: "motivation",
    icon: Target,
  },
  {
    name: "Success",
    arabicName: "النجاح",
    slug: "success",
    icon: Sparkles,
  },
  {
    name: "Philosophy",
    arabicName: "الفلسفة",
    slug: "philosophy",
    icon: BookOpen,
  },
];

function getDailyQuoteIndex(length: number) {
  const date = new Date().toISOString().slice(0, 10);
  const dateNumber = Number(date.replaceAll("-", ""));

  return dateNumber % length;
}

function Home() {
  const dailyQuoteIndex = getDailyQuoteIndex(quotes.length);
  const dailyQuote = quotes[dailyQuoteIndex];
  const otherQuotes = quotes.filter((_, index) => index !== dailyQuoteIndex);

  const { isArabic } = useLanguage();

  const carouselRef = useRef<HTMLDivElement>(null);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // Automatically scroll through quotes.
  useEffect(() => {
    const container = carouselRef.current;

    if (!container || isCarouselPaused) return;

    const interval = setInterval(() => {
      const maxScroll = container.scrollWidth - container.clientWidth;

      if (maxScroll <= 0) return;

      const isAtEnd = container.scrollLeft >= maxScroll - 10;

      if (isAtEnd) {
        container.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        container.scrollBy({
          left: 360,
          behavior: "smooth",
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isCarouselPaused]);

  // Manually navigate through the carousel.
  const scrollCarousel = (direction: "next" | "previous") => {
    const container = carouselRef.current;

    if (!container) return;

    container.scrollBy({
      left: direction === "next" ? 360 : -360,
      behavior: "smooth",
    });
  };

  return (
    <main className="mx-auto max-w-7xl px-6 pb-20 pt-10 md:pt-16">
      {/* Quote of the Day */}
      <section>
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            {isArabic ? "اقتباس اليوم" : "Quote of the Day"}
          </p>
        </div>

        <FeaturedQuote
          quote={dailyQuote.quote}
          translatedQuote={dailyQuote.translatedQuote}
          author={dailyQuote.author}
          category={
            isArabic ? dailyQuote.translatedCategory : dailyQuote.category
          }
        />
      </section>

      {/* More Quotes Carousel */}
      <section className="mt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {isArabic ? "اكتشف المزيد" : "Keep Exploring"}
            </p>

            <h2 className="font-heading text-3xl font-semibold text-foreground md:text-4xl">
              {isArabic ? "كلمات تستحق القراءة" : "Words Worth Reading"}
            </h2>

            <p className="mt-3 text-sm text-muted">
              {isArabic
                ? "مجموعة من الأفكار والكلمات التي قد تغيّر نظرتك للأشياء."
                : "Thoughts and words that might change the way you see things."}
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollCarousel("previous")}
              aria-label="Previous quotes"
              className="flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {isArabic ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
            </button>

            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              aria-label="Next quotes"
              className="flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {isArabic ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </button>
          </div>
        </div>

        {/* Carousel Track */}
        <div
          ref={carouselRef}
          dir="ltr"
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
          onTouchStart={() => setIsCarouselPaused(true)}
          onTouchEnd={() => setIsCarouselPaused(false)}
          onFocusCapture={() => setIsCarouselPaused(true)}
          onBlurCapture={(event) => {
            const nextTarget = event.relatedTarget;

            if (
              !nextTarget ||
              !event.currentTarget.contains(nextTarget as Node)
            ) {
              setIsCarouselPaused(false);
            }
          }}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {otherQuotes.map((quote) => (
            <div
              key={quote.id}
              className="mt-5 w-[85%] min-w-[280px] max-w-[380px] shrink-0 snap-start md:w-[45%] lg:w-[32%]"
              dir={isArabic ? "rtl" : "ltr"}
            >
              <QuoteCard quote={quote} />
            </div>
          ))}
        </div>

        <div className="mt-5 text-center sm:hidden">
          <p className="text-xs text-muted">
            {isArabic ? "اسحب لاكتشاف المزيد ←" : "Swipe to discover more →"}
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="mt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {isArabic ? "تصفّح حسب الموضوع" : "Explore by Topic"}
            </p>

            <h2 className="font-heading text-3xl font-semibold text-foreground md:text-4xl">
              {isArabic ? "ماذا تبحث عنه؟" : "What speaks to you?"}
            </h2>
          </div>

          <Link
            to="/categories"
            className="hidden text-sm font-medium text-accent transition-colors hover:text-foreground sm:block"
          >
            {isArabic ? "كل التصنيفات ←" : "All Categories →"}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {categories.map(({ name, arabicName, slug, icon: Icon }) => (
            <Link
              key={slug}
              to={`/quotes?category=${slug}`}
              className="group flex min-h-[135px] flex-col justify-between border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
            >
              <Icon
                size={22}
                strokeWidth={1.5}
                className="text-accent transition-transform group-hover:scale-110"
              />

              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {isArabic ? arabicName : name}
                </h3>

                <p className="mt-1 text-xs text-muted">
                  {isArabic ? "اكتشف الاقتباسات" : "Explore quotes"}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          to="/categories"
          className="mt-5 block text-center text-sm font-medium text-accent sm:hidden"
        >
          {isArabic ? "عرض جميع التصنيفات ←" : "View all categories →"}
        </Link>
      </section>

      {/* Final CTA */}
      <section className="mt-24 border-y border-border py-14 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {isArabic ? "المزيد من المعنى" : "More Meaning"}
        </p>

        <h2 className="font-heading text-3xl font-semibold text-foreground md:text-4xl">
          {isArabic ? "كل كلمة تحمل فكرة." : "Every word carries an idea."}
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted">
          {isArabic
            ? "اكتشف مجموعة من الاقتباسات والأفكار من عقول تركت أثرًا في العالم."
            : "Discover thoughts and quotes from minds that left their mark on the world."}
        </p>

        <Link
          to="/quotes"
          className="mt-7 inline-flex items-center gap-2 bg-foreground px-7 py-3 text-sm font-medium text-background transition-colors hover:bg-accent"
        >
          {isArabic ? "استكشف الاقتباسات" : "Explore Quotes"}

          {isArabic ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
        </Link>
      </section>
    </main>
  );
}

export default Home;
