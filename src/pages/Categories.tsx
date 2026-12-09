import { Link } from "react-router-dom";
import {
  Heart,
  Rocket,
  Trophy,
  Smile,
  Users,
  Brain,
  Crown,
  FlaskConical,
  MoonStar,
  Shield,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import CategoryCard from "../components/quotes/CategoryCard";
import { useLanguage } from "../hooks/useLanguage";

const categories = [
  {
    name: "Love",
    arabicName: "الحب",
    description: "Words about affection and human connection.",
    arabicDescription: "كلمات عن المودة والروابط الإنسانية.",
    count: 128,
    slug: "love",
    icon: Heart,
  },
  {
    name: "Motivation",
    arabicName: "التحفيز",
    description: "Ideas that inspire action and determination.",
    arabicDescription: "أفكار تلهم العمل والإصرار.",
    count: 96,
    slug: "motivation",
    icon: Rocket,
  },
  {
    name: "Success",
    arabicName: "النجاح",
    description: "Perspectives on achievement and ambition.",
    arabicDescription: "رؤى حول الإنجاز والطموح.",
    count: 84,
    slug: "success",
    icon: Trophy,
  },
  {
    name: "Happiness",
    arabicName: "السعادة",
    description: "Reflections on joy and inner peace.",
    arabicDescription: "تأملات حول الفرح والسلام الداخلي.",
    count: 76,
    slug: "happiness",
    icon: Smile,
  },
  {
    name: "Friendship",
    arabicName: "الصداقة",
    description: "Thoughts about friendship and loyalty.",
    arabicDescription: "أفكار عن الصداقة والوفاء.",
    count: 65,
    slug: "friendship",
    icon: Users,
  },
  {
    name: "Philosophy",
    arabicName: "الفلسفة",
    description: "Questions about existence and meaning.",
    arabicDescription: "أسئلة حول الوجود والمعنى.",
    count: 92,
    slug: "philosophy",
    icon: Brain,
  },
  {
    name: "Leadership",
    arabicName: "القيادة",
    description: "Wisdom about influence and responsibility.",
    arabicDescription: "حكم حول التأثير والمسؤولية.",
    count: 58,
    slug: "leadership",
    icon: Crown,
  },
  {
    name: "Science",
    arabicName: "العلم",
    description: "Ideas about discovery and knowledge.",
    arabicDescription: "أفكار حول الاكتشاف والمعرفة.",
    count: 43,
    slug: "science",
    icon: FlaskConical,
  },
  {
    name: "Dreams",
    arabicName: "الأحلام",
    description: "Words about hope and possibilities.",
    arabicDescription: "كلمات عن الأمل والإمكانات.",
    count: 71,
    slug: "dreams",
    icon: MoonStar,
  },
  {
    name: "Courage",
    arabicName: "الشجاعة",
    description: "Thoughts about strength and bravery.",
    arabicDescription: "أفكار عن القوة والإقدام.",
    count: 54,
    slug: "courage",
    icon: Shield,
  },
];

function Categories() {
  const { isArabic } = useLanguage();

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            {isArabic ? "اكتشف عالم الكلمات" : "DISCOVER THE WORLD OF WORDS"}
          </span>

          <h1
            className={`mt-5 text-4xl font-semibold leading-tight text-foreground md:text-6xl ${
              isArabic ? "font-arabic" : "font-heading"
            }`}
          >
            {isArabic ? "استكشف حسب التصنيف" : "Explore by Category"}
          </h1>

          <p
            className={`mt-6 max-w-2xl text-base leading-8 text-muted md:text-lg ${
              isArabic ? "font-arabic" : ""
            }`}
          >
            {isArabic
              ? "اكتشف كلمات وأفكارًا ملهمة مرتبة حسب الموضوعات التي تهمك."
              : "Discover meaningful words and inspiring ideas organized around the subjects that matter to you."}
          </p>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            {isArabic ? "تصنيفات مميزة" : "Featured Categories"}
          </h2>

          <span className="text-xs uppercase tracking-widest text-muted">
            {isArabic ? "مختارة لك" : "EDITOR'S PICK"}
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Wisdom */}
          <Link
            to="/quotes?category=wisdom"
            className="group relative flex min-h-[320px] items-end overflow-hidden bg-[#242424] p-8 md:min-h-[380px] md:p-10"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.05)), url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000&q=85')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="relative z-10 w-full">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6B783]">
                {isArabic ? "المعرفة والتأمل" : "KNOWLEDGE & REFLECTION"}
              </span>

              <h3
                className={`mt-4 text-4xl font-semibold text-white md:text-5xl ${
                  isArabic ? "font-arabic" : "font-heading"
                }`}
              >
                {isArabic ? "الحكمة" : "Wisdom"}
              </h3>

              <p
                className={`mt-3 max-w-md text-sm leading-7 text-white/75 ${
                  isArabic ? "font-arabic" : ""
                }`}
              >
                {isArabic
                  ? "أفكار عميقة ورؤى تساعدنا على فهم الحياة بشكل أفضل."
                  : "Deep thoughts and timeless insights that help us understand life better."}
              </p>

              <div className="mt-7 flex items-center gap-3 text-sm font-medium text-[#D6B783]">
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
              </div>
            </div>

            <span className="absolute right-8 top-5 font-heading text-8xl text-white/20">
              ”
            </span>
          </Link>

          {/* Life */}
          <Link
            to="/quotes?category=life"
            className="group relative flex min-h-[320px] items-end overflow-hidden bg-[#242424] p-8 md:min-h-[380px] md:p-10"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.05)), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="relative z-10 w-full">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6B783]">
                {isArabic ? "التجربة الإنسانية" : "THE HUMAN EXPERIENCE"}
              </span>

              <h3
                className={`mt-4 text-4xl font-semibold text-white md:text-5xl ${
                  isArabic ? "font-arabic" : "font-heading"
                }`}
              >
                {isArabic ? "الحياة" : "Life"}
              </h3>

              <p
                className={`mt-3 max-w-md text-sm leading-7 text-white/75 ${
                  isArabic ? "font-arabic" : ""
                }`}
              >
                {isArabic
                  ? "تأملات في الرحلة الإنسانية، وتفاصيل الحياة ومعانيها."
                  : "Reflections on the human journey, its moments and meanings."}
              </p>

              <div className="mt-7 flex items-center gap-3 text-sm font-medium text-[#D6B783]">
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
              </div>
            </div>

            <span className="absolute right-8 top-5 font-heading text-8xl text-white/20">
              ”
            </span>
          </Link>
        </div>
      </section>

      {/* All Categories */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {isArabic ? "تصفح المجموعة" : "BROWSE COLLECTION"}
            </span>

            <h2
              className={`mt-3 text-3xl font-semibold text-foreground md:text-4xl ${
                isArabic ? "font-arabic" : "font-heading"
              }`}
            >
              {isArabic ? "جميع التصنيفات" : "All Categories"}
            </h2>
          </div>

          <p className="text-sm text-muted">
            {isArabic
              ? `${categories.length + 2} تصنيفًا لاستكشافها`
              : `${categories.length + 2} categories to explore`}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.slug} {...category} />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex flex-col items-center justify-between gap-8 bg-[#242424] px-8 py-12 text-center md:flex-row md:px-14 md:py-14 md:text-start">
          <div>
            <h2
              className={`text-3xl font-semibold text-white md:text-4xl ${
                isArabic ? "font-arabic" : "font-heading"
              }`}
            >
              {isArabic
                ? "هناك دائمًا ما يستحق القراءة."
                : "Words Worth Discovering."}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">
              {isArabic
                ? "اكتشف مجموعتنا الكاملة من الاقتباسات والأفكار الملهمة."
                : "Explore our complete collection of meaningful quotes and timeless ideas."}
            </p>
          </div>

          <Link
            to="/quotes"
            className="flex shrink-0 items-center gap-3 bg-accent px-7 py-4 text-sm font-semibold text-background transition-colors hover:bg-[#a17f4f]"
          >
            {isArabic ? "جميع الاقتباسات" : "Explore All Quotes"}
            {isArabic ? <ArrowLeft size={17} /> : <ArrowUpRight size={17} />}
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Categories;
