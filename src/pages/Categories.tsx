import { Link } from "react-router-dom";
import {
  Heart,
  Rocket,
  Trophy,
  Brain,
  Lightbulb,
  BookOpen,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import CategoryCard from "../components/quotes/CategoryCard";
import { useLanguage } from "../hooks/useLanguage";

import categories from "../data/categories.json";
import quotes from "../data/quotes.json";

const categoryIcons: Record<string, LucideIcon> = {
  wisdom: Lightbulb,
  life: Heart,
  motivation: Rocket,
  success: Trophy,
  philosophy: Brain,
};

const featuredImages: Record<string, string> = {
  wisdom: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200",
  life: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
};

function Categories() {
  const { isArabic } = useLanguage();

  const featuredCategories = categories.filter((category) =>
    ["wisdom", "life"].includes(category.slug),
  );

  const otherCategories = categories.filter(
    (category) => !["wisdom", "life"].includes(category.slug),
  );

  const getQuoteCount = (categoryId: number) =>
    quotes.filter((quote) => quote.categoryId === categoryId).length;

  return (
    <main className="min-h-screen bg-background">
      {/* Featured Categories */}
      {featuredCategories.length > 0 && (
        <section className="py-10">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {isArabic ? "مختارة لك" : "Featured"}
              </span>

              <h2 className="mt-3 font-heading text-3xl font-semibold text-foreground">
                {isArabic ? "مواضيع تستحق التأمل" : "Explore Ideas"}
              </h2>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              {featuredCategories.map((category) => {
                const image = featuredImages[category.slug];

                const name = isArabic
                  ? category.translations.ar.name
                  : category.translations.en.name;

                const description = isArabic
                  ? category.translations.ar.description
                  : category.translations.en.description;

                return (
                  <Link
                    key={category.id}
                    to={`/quotes?category=${category.slug}`}
                    className="group relative flex min-h-[340px] items-end overflow-hidden bg-[#242424]"
                  >
                    {image && (
                      <img
                        src={image}
                        alt={name}
                        className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    <div className="relative z-10 w-full p-8 text-white md:p-10">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                        {getQuoteCount(category.id)}{" "}
                        {isArabic ? "اقتباسات" : "Quotes"}
                      </span>

                      <h3
                        className={`mt-4 text-3xl font-semibold ${
                          isArabic ? "font-arabic" : "font-heading"
                        }`}
                      >
                        {name}
                      </h3>

                      <p
                        className={`mt-3 max-w-md text-sm leading-7 text-white/70 ${
                          isArabic ? "font-arabic" : ""
                        }`}
                      >
                        {description}
                      </p>

                      <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-accent">
                        {isArabic ? "استكشف الاقتباسات" : "Explore Quotes"}

                        {isArabic ? (
                          <ArrowLeft
                            size={18}
                            className="transition-transform group-hover:-translate-x-1"
                          />
                        ) : (
                          <ArrowRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* All Categories */}
      <section className="bg-background py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {isArabic ? "جميع المواضيع" : "The Collection"}
            </span>

            <h2 className="mt-3 font-heading text-3xl font-semibold text-foreground">
              {isArabic ? "جميع التصنيفات" : "All Categories"}
            </h2>
          </div>

          {otherCategories.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherCategories.map((category) => {
                const Icon = categoryIcons[category.slug] ?? BookOpen;

                return (
                  <CategoryCard
                    key={category.id}
                    name={category.translations.en.name}
                    arabicName={category.translations.ar.name}
                    description={category.translations.en.description}
                    arabicDescription={category.translations.ar.description}
                    count={getQuoteCount(category.id)}
                    slug={category.slug}
                    icon={Icon}
                  />
                );
              })}
            </div>
          ) : (
            <p className="py-10 text-sm text-muted">
              {isArabic
                ? "لا توجد تصنيفات أخرى حاليًا."
                : "No additional categories available."}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Categories;
