import { articles } from "@/lib/placeholder-data";
import ArticleCard from "@/components/ArticleCard";
import SectionHeading from "@/components/SectionHeading";

export default function BlogPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-linen text-center">
        <div className="max-w-2xl mx-auto px-6">
          <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">Jenny&rsquo;s Blog</span>
          <h1 className="font-serif text-5xl md:text-6xl text-ink-blue mt-5 leading-tight">Stories & Reflections</h1>
          <p className="font-sans text-lg text-soft-charcoal/80 mt-5 leading-relaxed">
            Honest writing for women who want to live and lead faithfully. Read slowly.
          </p>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, i) => (
              <ArticleCard key={article.slug} article={article} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
