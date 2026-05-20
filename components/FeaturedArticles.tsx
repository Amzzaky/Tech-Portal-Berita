import { ArticleCard } from "@/components/ArticleCard";
import { SectionHeader } from "@/components/SectionHeader";
import { featuredArticles } from "@/data/site-content";

export function FeaturedArticles() {
  return (
    <section id="articles" className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Featured Articles"
          title="Start with the highest leverage reads"
          description="Clear tutorials and field notes for building, publishing, and selling smarter with modern tech."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {featuredArticles.map((article) => (
            <ArticleCard key={article.title} {...article} featured />
          ))}
        </div>
      </div>
    </section>
  );
}
