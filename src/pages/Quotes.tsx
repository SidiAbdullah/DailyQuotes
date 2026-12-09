import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";

import { useLanguage } from "../hooks/useLanguage";
import QuoteCard from "../components/quotes/QuoteCard";

import quotes from "../data/quotes.json";
import authors from "../data/authors.json";
import categories from "../data/categories.json";

function Quotes() {
  const { isArabic } = useLanguage();

  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");

  const [sortOrder, setSortOrder] = useState("newest");

  const selectedCategory = searchParams.get("category") ?? "all";

  const getAuthor = (authorId: number) =>
    authors.find((author) => author.id === authorId);

  const getCategory = (categoryId: number) =>
    categories.find((category) => category.id === categoryId);

  const displayedQuotes = useMemo(() => {
    let result = quotes.map((quote) => {
      const author = getAuthor(quote.authorId);
      const category = getCategory(quote.categoryId);

      return {
        id: quote.id,
        quote: quote.originalText,
        translatedQuote: quote.translations?.ar ?? quote.originalText,
        author: author?.name ?? "Unknown Author",
        category: category?.translations.en.name ?? "Uncategorized",
        translatedCategory: category?.translations.ar.name ?? "غير مصنف",
        categorySlug: category?.slug ?? "",
      };
    });

    if (selectedCategory !== "all") {
      result = result.filter(
        (quote) => quote.categorySlug === selectedCategory,
      );
    }

    const normalizedSearch = search.trim().toLowerCase();

    if (normalizedSearch) {
      result = result.filter((quote) => {
        return (
          quote.quote.toLowerCase().includes(normalizedSearch) ||
          quote.translatedQuote.includes(search.trim()) ||
          quote.author.toLowerCase().includes(normalizedSearch) ||
          quote.category.toLowerCase().includes(normalizedSearch) ||
          quote.translatedCategory.includes(search.trim())
        );
      });
    }

    if (sortOrder === "newest") {
      result.sort((a, b) => b.id - a.id);
    } else if (sortOrder === "oldest") {
      result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [search, selectedCategory, sortOrder]);

  const handleCategoryChange = (slug: string) => {
    if (slug === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Filters */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-6">
          {/* Search */}
          <div className="relative">
            <Search
              size={19}
              className={`absolute top-1/2 -translate-y-1/2 text-muted ${
                isArabic ? "right-5" : "left-5"
              }`}
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={
                isArabic
                  ? "ابحث عن اقتباس أو مؤلف..."
                  : "Search quotes or authors..."
              }
              className={`h-14 w-full border border-border bg-background px-14 text-sm text-foreground outline-none transition-colors focus:border-accent ${
                isArabic ? "font-arabic text-right" : ""
              }`}
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleCategoryChange("all")}
              className={`border px-5 py-3 text-sm transition-colors ${
                selectedCategory === "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {isArabic ? "الكل" : "All"}
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.slug)}
                className={`border px-5 py-3 text-sm transition-colors ${
                  selectedCategory === category.slug
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted hover:border-accent hover:text-accent"
                }`}
              >
                {isArabic
                  ? category.translations.ar.name
                  : category.translations.en.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="mt-12 flex flex-col justify-between gap-5 border-b border-border pb-6 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-muted">
            {displayedQuotes.length} {isArabic ? "اقتباسات" : "Quotes"}
          </p>

          <div className="flex items-center gap-3">
            <SlidersHorizontal size={17} className="text-muted" />

            <label htmlFor="sort" className="text-sm text-muted">
              {isArabic ? "الترتيب:" : "Sort by:"}
            </label>

            <select
              id="sort"
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              className="border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
            >
              <option value="newest">
                {isArabic ? "الأحدث" : "Newest First"}
              </option>

              <option value="oldest">
                {isArabic ? "الأقدم" : "Oldest First"}
              </option>
            </select>
          </div>
        </div>

        {/* Quotes Grid */}
        {displayedQuotes.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedQuotes.map((quote) => (
              <QuoteCard
                key={quote.id}
                quote={{
                  id: quote.id,
                  quote: quote.quote,
                  translatedQuote: quote.translatedQuote,
                  author: quote.author,
                  category: quote.category,
                  translatedCategory: quote.translatedCategory,
                }}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <Search size={35} className="mx-auto text-accent/50" />

            <h2 className="mt-6 text-xl font-semibold text-foreground">
              {isArabic ? "لم يتم العثور على اقتباسات" : "No Quotes Found"}
            </h2>

            <p className="mt-3 text-sm text-muted">
              {isArabic
                ? "جرّب تغيير كلمات البحث أو التصنيف."
                : "Try changing your search or selected category."}
            </p>

            <button
              onClick={() => {
                setSearch("");
                handleCategoryChange("all");
              }}
              className="mt-6 text-sm font-semibold text-accent hover:underline"
            >
              {isArabic ? "مسح الفلاتر" : "Clear Filters"}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Quotes;
