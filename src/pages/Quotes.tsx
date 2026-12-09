import { Search, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import QuoteCard from "../components/quotes/QuoteCard";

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
    translatedQuote: "الحياة هي ما يحدث بينما تكون مشغولًا بوضع خطط أخرى.",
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
    quote:
      "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    translatedQuote:
      "النجاح ليس نهائيًا، والفشل ليس قاتلًا؛ ما يهم هو الشجاعة للاستمرار.",
    author: "Winston Churchill",
    category: "Success",
    translatedCategory: "النجاح",
  },
  {
    id: 5,
    quote:
      "The future belongs to those who believe in the beauty of their dreams.",
    translatedQuote: "المستقبل ينتمي إلى أولئك الذين يؤمنون بجمال أحلامهم.",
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

function Quotes() {
  const { isArabic } = useLanguage();

  const categories = [
    {
      category: "ALL",
      translatedCategory: "الكل",
    },
    {
      category: "Life",
      translatedCategory: "الحياة",
    },
    {
      category: "Wisdom",
      translatedCategory: "الحكمة",
    },
    {
      category: "Motivation",
      translatedCategory: "التحفيز",
    },
    {
      category: "Success",
      translatedCategory: "النجاح",
    },
    {
      category: "Philosophy",
      translatedCategory: "الفلسفة",
    },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-16 md:py-24">
      {/* Page Heading */}
      <section className="mb-14 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          {isArabic ? "اكتشف الكلمات" : "Discover the Words"}
        </span>

        <h1
          className={`mt-5 text-4xl text-foreground md:text-6xl ${
            isArabic ? "font-arabic" : "font-heading"
          }`}
        >
          {isArabic ? "مجموعة الاقتباسات" : "Explore Quotes"}
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-muted md:text-base">
          {isArabic
            ? "اكتشف أفكارًا ملهمة وحكمًا خالدة من عقول غيّرت العالم."
            : "Discover inspiring thoughts and timeless wisdom from minds that shaped the world."}
        </p>
      </section>

      {/* Search */}
      <section className="mx-auto mb-10 max-w-2xl">
        <div className="flex items-center border border-border bg-card px-4 py-2">
          <Search size={19} className="shrink-0 text-muted" />

          <input
            type="text"
            placeholder={
              isArabic
                ? "ابحث عن اقتباس أو مؤلف..."
                : "Search quotes or authors..."
            }
            className={`min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted ${
              isArabic ? "font-arabic" : ""
            }`}
          />

          <button
            aria-label="Filter quotes"
            className="border-l border-border pl-4 text-muted transition-colors hover:text-accent"
          >
            <SlidersHorizontal size={19} />
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category.category}
              className="border border-border px-5 py-2 text-xs font-medium text-muted transition-all hover:border-accent hover:bg-accent hover:text-white"
            >
              {isArabic ? category.translatedCategory : category.category}
            </button>
          ))}
        </div>
      </section>

      {/* Results Header */}
      <div className="mb-8 flex items-center justify-between border-b border-border pb-5">
        <p className="text-sm text-muted">
          {isArabic ? "6 اقتباسات" : "6 Quotes"}
        </p>

        <button className="text-sm text-muted transition-colors hover:text-accent">
          {isArabic ? "الأحدث أولًا" : "Newest First"}
        </button>
      </div>

      {/* Quotes Grid */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quotes.map((quote) => (
          <QuoteCard key={quote.id} quote={quote} />
        ))}
      </section>
    </main>
  );
}

export default Quotes;
