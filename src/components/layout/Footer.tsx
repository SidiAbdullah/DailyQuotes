import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

export function Footer() {
  const { isArabic } = useLanguage();

  return (
    <footer className="mt-24 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-start">
            <Link
              to="/"
              className="font-heading text-2xl font-bold tracking-tight text-foreground"
            >
              Daily<span className="text-accent">Quotes</span>
            </Link>

            <p
              className={`mt-3 max-w-sm text-sm leading-7 text-muted ${
                isArabic ? "font-arabic" : ""
              }`}
            >
              {isArabic
                ? "مجموعة من الكلمات الخالدة والأفكار العميقة والحكم التي تستحق أن نتذكرها."
                : "A collection of timeless words, meaningful thoughts, and wisdom worth remembering."}
            </p>
          </div>

          <nav className="flex items-center gap-8 text-sm text-muted">
            <Link to="/" className="transition-colors hover:text-accent">
              {isArabic ? "الرئيسية" : "Home"}
            </Link>

            <Link to="/quotes" className="transition-colors hover:text-accent">
              {isArabic ? "استكشف الاقتباسات" : "Explore Quotes"}
            </Link>

            <Link
              to="/categories"
              className="transition-colors hover:text-accent"
            >
              {isArabic ? "التصنيفات" : "Categories"}
            </Link>

            <a
              href="#top"
              className="flex items-center gap-2 transition-colors hover:text-accent"
            >
              {isArabic ? "العودة للأعلى" : "Back to top"}
              <ArrowUp size={15} />
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} DailyQuotes{" "}
            {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>

          <p>{isArabic ? "كلمات تبقى معك." : "Words that stay with you."}</p>
        </div>
      </div>
    </footer>
  );
}
