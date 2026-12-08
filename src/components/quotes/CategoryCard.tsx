import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

interface CategoryCardProps {
  name: string;
  arabicName: string;
  description: string;
  arabicDescription: string;
  count: number;
  slug: string;
  icon: LucideIcon;
}

function CategoryCard({
  name,
  arabicName,
  description,
  arabicDescription,
  count,
  slug,
  icon: Icon,
}: CategoryCardProps) {
  const { isArabic } = useLanguage();

  return (
    <Link
      to={`/quotes?category=${slug}`}
      className="group flex min-h-[190px] flex-col justify-between border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center bg-background text-accent transition-colors group-hover:bg-accent group-hover:text-white">
          <Icon size={21} strokeWidth={1.5} />
        </div>

        {isArabic ? (
          <ArrowDownLeft
            size={18}
            className="text-muted transition-all group-hover:-translate-x-1 group-hover:text-accent"
          />
        ) : (
          <ArrowUpRight
            size={18}
            className="text-muted transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
          />
        )}
      </div>

      <div className="mt-8">
        <h3 className="font-heading text-xl font-semibold text-foreground">
          {isArabic ? arabicName : name}
        </h3>

        <p
          className={`mt-2 text-sm leading-6 text-muted ${
            isArabic ? "font-arabic" : ""
          }`}
        >
          {isArabic ? arabicDescription : description}
        </p>

        <p className="mt-5 text-xs font-medium text-accent">
          {count} {isArabic ? "اقتباسًا" : "Quotes"}
        </p>
      </div>
    </Link>
  );
}

export default CategoryCard;
