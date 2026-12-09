import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

import FeaturedQuote from "../components/quotes/FeaturedQuote";
import QuoteCard from "../components/quotes/QuoteCard";
import { useLanguage } from "../hooks/useLanguage";

import quotes from "../data/quotes.json";
import authors from "../data/authors.json";
import categories from "../data/categories.json";

function getDailyQuoteIndex(length: number) {
  const date = new Date().toISOString().slice(0, 10);
  const dateNumber = Number(date.replaceAll("-", ""));

  return dateNumber % length;
}

function Home() {
  const { isArabic } = useLanguage();

  const carouselRef = useRef<HTMLDivElement>(null);

  const [isPaused, setIsPaused] = useState(false);

  const dailyQuote =
    quotes.length > 0 ? quotes[getDailyQuoteIndex(quotes.length)] : null;

  const otherQuotes = quotes.filter((quote) => quote.id !== dailyQuote?.id);

  const getAuthor = (authorId: number) =>
    authors.find((author) => author.id === authorId);

  const getCategory = (categoryId: number) =>
    categories.find((category) => category.id === categoryId);

  const dailyAuthor = dailyQuote ? getAuthor(dailyQuote.authorId) : null;

  const dailyCategory = dailyQuote ? getCategory(dailyQuote.categoryId) : null;

  const displayedQuotes = otherQuotes.map((quote) => {
    const author = getAuthor(quote.authorId);
    const category = getCategory(quote.categoryId);

    return {
      id: quote.id,
      quote: quote.originalText,
      translatedQuote: quote.translations?.ar ?? quote.originalText,
      author: author?.name ?? "Unknown Author",
      category: category?.translations.en.name ?? "Uncategorized",
      translatedCategory: category?.translations.ar.name ?? "غير مصنف",
    };
  });

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const amount = direction === "left" ? -360 : 360;

    carouselRef.current.scrollBy({
      left: isArabic ? -amount : amount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (isPaused || otherQuotes.length <= 1) return;

    const interval = setInterval(() => {
      if (!carouselRef.current) return;

      const element = carouselRef.current;

      const maxScroll = element.scrollWidth - element.clientWidth;
      const currentScroll = Math.abs(element.scrollLeft);

      if (currentScroll >= maxScroll - 10) {
        element.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        element.scrollBy({
          left: isArabic ? -360 : 360,
          behavior: "smooth",
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, isArabic, otherQuotes.length]);

  return (
    <main dir={isArabic ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        {/* Decorative Elements */}
        <div className="pointer-events-none absolute -top-40 left-1/3 h-[450px] w-[450px] rounded-full bg-accent/5 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:gap-20 md:py-8">
          {/* Hero Content */}
          <div className="relative z-10">
            <h1
              className={`max-w-xl text-5xl font-semibold leading-[1.2] tracking-tight text-foreground md:text-6xl lg:text-7xl ${
                isArabic ? "font-arabic" : "font-heading"
              }`}
            >
              {isArabic ? (
                <>
                  كلمات عظيمة،
                  <span className="mt-2 block text-accent">وأفكار تبقى.</span>
                </>
              ) : (
                <>
                  Words that inspire.
                  <span className="mt-2 block text-accent">
                    Ideas that stay.
                  </span>
                </>
              )}
            </h1>

            <p
              className={`mt-8 max-w-lg text-base leading-8 text-muted md:text-lg ${
                isArabic ? "font-arabic" : ""
              }`}
            >
              {isArabic
                ? "اكتشف مجموعة من الاقتباسات الملهمة والأفكار العميقة من عقول تركت أثرًا في العالم."
                : "Discover timeless quotes and meaningful thoughts from remarkable minds throughout history."}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/quotes"
                className="group inline-flex items-center gap-4 bg-foreground px-7 py-4 text-sm font-semibold text-background transition-all hover:bg-accent"
              >
                {isArabic ? "استكشف الاقتباسات" : "Explore Quotes"}

                {isArabic ? (
                  <ArrowLeft
                    size={17}
                    className="transition-transform group-hover:-translate-x-1"
                  />
                ) : (
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </Link>

              <Link
                to="/categories"
                className="inline-flex items-center gap-3 border border-border px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                {isArabic ? "تصفح التصنيفات" : "Browse Categories"}
              </Link>
            </div>

            {/* Small Statistics */}
            <div className="mt-16 flex items-center gap-10 border-t border-border pt-8">
              <div>
                <p className="font-heading text-2xl font-semibold text-foreground">
                  {quotes.length}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {isArabic ? "اقتباسات" : "Quotes"}
                </p>
              </div>

              <div className="h-10 w-px bg-border" />

              <div>
                <p className="font-heading text-2xl font-semibold text-foreground">
                  {authors.length}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {isArabic ? "مؤلفون" : "Authors"}
                </p>
              </div>

              <div className="h-10 w-px bg-border" />

              <div>
                <p className="font-heading text-2xl font-semibold text-foreground">
                  {categories.length}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {isArabic ? "تصنيفات" : "Categories"}
                </p>
              </div>
            </div>
          </div>

          {/* Featured Quote */}
          <div className="relative">
            <div className="absolute -right-8 -top-8 h-40 w-40 border border-accent/20" />

            <div className="absolute -bottom-8 -left-8 h-40 w-40 bg-accent/5" />

            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BookOpen size={17} className="text-accent" />

                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    {isArabic ? "اقتباس اليوم" : "Quote of the Day"}
                  </span>
                </div>

                <span className="h-px flex-1 bg-border mx-5" />
              </div>

              {dailyQuote && dailyAuthor && dailyCategory && (
                <FeaturedQuote
                  quote={dailyQuote.originalText}
                  translatedQuote={dailyQuote.translations?.ar}
                  author={dailyAuthor.name}
                  category={dailyCategory.translations.en.name}
                  translatedCategory={dailyCategory.translations.ar.name}
                />
              )}
            </div>
          </div>
        </div>

        {/* Bottom Decoration */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </section>

      {/* Recent Quotes */}
      <section className="bg-background py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          {/* Section Header */}
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {isArabic ? "اكتشف المزيد" : "Discover More"}
                </span>
              </div>

              <h2
                className={`text-3xl font-semibold text-foreground md:text-4xl ${
                  isArabic ? "font-arabic" : "font-heading"
                }`}
              >
                {isArabic ? "اقتباسات تستحق القراءة" : "Words Worth Reading"}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                {isArabic
                  ? "مجموعة مختارة من الأفكار التي قد تغيّر طريقة تفكيرك."
                  : "A selection of thoughts that might change the way you see things."}
              </p>
            </div>

            <Link
              to="/quotes"
              className="group inline-flex items-center gap-3 text-sm font-semibold text-foreground transition-colors hover:text-accent"
            >
              {isArabic ? "جميع الاقتباسات" : "View All Quotes"}

              {isArabic ? (
                <ArrowLeft
                  size={17}
                  className="transition-transform group-hover:-translate-x-1"
                />
              ) : (
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              )}
            </Link>
          </div>

          {/* Quotes Carousel */}
          {displayedQuotes.length > 0 ? (
            <>
              <div
                ref={carouselRef}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={() => setIsPaused(true)}
                onTouchEnd={() => setIsPaused(false)}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                className="flex gap-6 overflow-x-auto scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {displayedQuotes.map((quote) => (
                  <div
                    key={quote.id}
                    className="mt-6 min-w-[300px] flex-1 md:min-w-[340px]"
                  >
                    <QuoteCard quote={quote} />
                  </div>
                ))}
              </div>

              {/* Carousel Controls */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-muted">
                  {isArabic
                    ? "اكتشف المزيد من الاقتباسات"
                    : "Discover more quotes"}
                </span>

                <div className="flex gap-3">
                  <button
                    onClick={() => scrollCarousel("left")}
                    aria-label="Previous quotes"
                    className="flex h-11 w-11 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <button
                    onClick={() => scrollCarousel("right")}
                    aria-label="Next quotes"
                    className="flex h-11 w-11 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <p className="py-12 text-center text-sm text-muted">
              {isArabic
                ? "لا توجد اقتباسات أخرى حاليًا."
                : "No additional quotes available."}
            </p>
          )}
        </div>
      </section>

      {/* Closing Section */}
      <section className="border-t border-border bg-background py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:text-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              DailyQuotes
            </span>

            <h2
              className={`mt-3 text-2xl font-semibold text-foreground md:text-3xl ${
                isArabic ? "font-arabic" : "font-heading"
              }`}
            >
              {isArabic
                ? "هناك دائمًا فكرة تستحق الاكتشاف."
                : "There is always an idea worth discovering."}
            </h2>
          </div>

          <Link
            to="/quotes"
            className="group inline-flex shrink-0 items-center gap-3 border-b border-accent pb-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
          >
            {isArabic ? "ابدأ الاستكشاف" : "Start Exploring"}

            {isArabic ? (
              <ArrowLeft
                size={17}
                className="transition-transform group-hover:-translate-x-1"
              />
            ) : (
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            )}
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
