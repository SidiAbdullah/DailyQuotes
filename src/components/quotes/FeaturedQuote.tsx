import { useState } from "react";
import { Heart, Share2, Copy, Check } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

interface FeaturedQuoteProps {
  quote: string;
  translatedQuote?: string;
  author: string;
  category: string;
  translatedCategory?: string;
}

function FeaturedQuote({
  quote,
  translatedQuote,
  author,
  category,
  translatedCategory,
}: FeaturedQuoteProps) {
  const { isArabic } = useLanguage();

  const [isFavorite, setIsFavorite] = useState(false);
  const [copied, setCopied] = useState(false);

  const displayedQuote = isArabic && translatedQuote ? translatedQuote : quote;
  const displayedCategory =
    isArabic && translatedCategory ? translatedCategory : category;

  const shareText = `"${displayedQuote}" — ${author}`;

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
    <article className="relative overflow-hidden bg-[#242424] p-8 text-white md:p-12">
      {/* Category */}
      <div className="mb-6 flex items-center justify-between">
        <span className="text-lg font-semibold uppercase tracking-[0.2em] text-accent">
          {displayedCategory}
        </span>

        <span className="font-heading text-8xl leading-none text-accent/20">
          ”
        </span>
      </div>

      <div className="relative z-10">
        <blockquote
          className={`max-w-4xl text-2xl leading-relaxed md:text-4xl ${
            isArabic ? "font-arabic" : "font-heading"
          }`}
        >
          “{displayedQuote}”
        </blockquote>

        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold">{author}</p>
            <p className="mt-1 text-xs text-white/50">
              {isArabic ? "صاحب الاقتباس" : "Author"}
            </p>
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              aria-label="Toggle favorite"
              className="text-white/60 transition-colors hover:text-[#B89563]"
            >
              <Heart
                size={19}
                className={isFavorite ? "fill-[#B89563] text-[#B89563]" : ""}
              />
            </button>

            <button
              onClick={handleCopy}
              aria-label="Copy quote"
              className="text-white/60 transition-colors hover:text-[#B89563]"
            >
              {copied ? <Check size={19} /> : <Copy size={19} />}
            </button>

            <button
              onClick={handleShare}
              aria-label="Share quote"
              className="text-white/60 transition-colors hover:text-[#B89563]"
            >
              <Share2 size={19} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default FeaturedQuote;
