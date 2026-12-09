import { useState } from "react";
import { Heart, Share2, Copy, Check } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

interface Quote {
  id: number;
  quote: string;
  translatedQuote: string;
  author: string;
  category: string;
  translatedCategory: string;
}

interface QuoteCardProps {
  quote: Quote;
}

function QuoteCard({ quote }: QuoteCardProps) {
  const { isArabic } = useLanguage();

  const [isFavorite, setIsFavorite] = useState(false);
  const [copied, setCopied] = useState(false);

  const displayedQuote = isArabic ? quote.translatedQuote : quote.quote;

  const shareText = `"${displayedQuote}" — ${quote.author}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Unable to copy quote.");
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "DailyQuotes",
          text: shareText,
        });
      } else {
        await handleCopy();
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Unable to share quote.", error);
      }
    }
  };

  return (
    <article className="group flex min-h-[280px] flex-col border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg">
      {/* Category */}
      <div className="mb-7 flex items-center justify-between">
        <span className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">
          {isArabic ? quote.translatedCategory : quote.category}
        </span>

        <span className="font-heading text-4xl leading-none text-accent/20">
          ”
        </span>
      </div>

      {/* Quote */}
      <blockquote
        className={`flex-1 text-lg leading-8 text-foreground ${
          isArabic ? "font-arabic" : "font-heading"
        }`}
      >
        “{displayedQuote}”
      </blockquote>

      {/* Author */}
      <div className="mt-8 border-t border-border pt-5">
        <p className="text-sm font-semibold text-foreground">{quote.author}</p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs text-muted">
            {isArabic ? "اقتباس" : "Quote"} #{quote.id}
          </span>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              aria-label="Toggle favorite"
              className={`transition-colors ${
                isFavorite ? "text-red-400" : "text-muted hover:text-red-400"
              }`}
            >
              <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
            </button>

            <button
              onClick={handleCopy}
              aria-label="Copy quote"
              className="text-muted transition-colors hover:text-accent"
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}
            </button>

            <button
              onClick={handleShare}
              aria-label="Share quote"
              className="text-muted transition-colors hover:text-accent"
            >
              <Share2 size={17} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default QuoteCard;
