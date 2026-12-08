import { Link } from "react-router-dom";
import { Search, ArrowRight, Shuffle } from "lucide-react";
import FeaturedQuote from "../components/quotes/FeaturedQuote";
import { useLanguage } from "../hooks/useLanguage";

function Home() {
  const { isArabic } = useLanguage();

  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 py-24 text-center md:py-36">
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-accent" />

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {isArabic
              ? "مجموعة من الحكم الخالدة"
              : "A Collection of Timeless Wisdom"}
          </span>

          <span className="h-px w-8 bg-accent" />
        </div>

        <h1
          className={`mx-auto max-w-4xl text-5xl leading-tight tracking-tight text-foreground md:text-7xl md:leading-[1.4] ${
            isArabic ? "font-arabic" : "font-heading"
          }`}
        >
          {isArabic ? (
            <>
              كلمات
              <br />
              <span className="italic text-accent">تبقى معك.</span>
            </>
          ) : (
            <>
              Words That
              <br />
              <span className="italic text-accent">Stay With You.</span>
            </>
          )}
        </h1>

        <p
          className={`mx-auto mt-8 max-w-2xl text-base leading-8 text-muted md:text-lg ${
            isArabic ? "font-arabic" : ""
          }`}
        >
          {isArabic
            ? "اكتشف الحكم الخالدة والأفكار الملهمة والكلمات العميقة لأصحاب العقول الاستثنائية عبر التاريخ."
            : "Discover timeless wisdom, inspiring thoughts, and meaningful words from extraordinary minds throughout history."}
        </p>

        <div className="mx-auto mt-12 flex max-w-2xl items-center border border-border bg-card p-2 shadow-sm">
          <Search size={20} className="ml-3 shrink-0 text-muted" />

          <input
            type="text"
            placeholder={
              isArabic
                ? "ابحث عن اقتباسات أو مؤلفين أو مواضيع..."
                : "Search quotes, authors, or topics..."
            }
            className={`min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted ${
              isArabic ? "font-arabic" : ""
            }`}
          />

          <Link
            to="/quotes"
            className={`bg-foreground text-background px-6 py-3 text-sm font-medium transition-colors hover:bg-accent ${
              isArabic ? "font-arabic" : ""
            }`}
          >
            {isArabic ? "بحث" : "Search"}
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <Link
            to="/quotes"
            className="flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
          >
            {isArabic ? "استكشف الاقتباسات" : "Explore Quotes"}
            <ArrowRight size={16} />
          </Link>

          <button className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
            <Shuffle size={16} />
            {isArabic ? "اكتشف اقتباسًا عشوائيًا" : "Discover Something Random"}
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6">
        <FeaturedQuote
          quote="The only way to do great work is to love what you do."
          translatedQuote="الطريقة الوحيدة لإنجاز عمل عظيم هي أن تحب ما تفعله."
          author="Steve Jobs"
          category={isArabic ? "التحفيز · الحياة" : "Motivation · Life"}
        />
      </div>
    </main>
  );
}

export default Home;
