import { ArticleCard } from "@/components/ArticleCard";
import { SectionHeader } from "@/components/SectionHeader";
import { latestPosts } from "@/data/site-content";

export function LatestPosts() {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Latest Posts"
          title="Fresh notes for digital creators"
          description="A fast-moving library of app picks, creator systems, product ideas, and growth workflows."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <ArticleCard key={post.title} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}
