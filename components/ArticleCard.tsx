type ArticleCardProps = {
  title: string;
  category: string;
  readTime: string;
  description: string;
  image: string;
  featured?: boolean;
};

export function ArticleCard({
  title,
  category,
  readTime,
  description,
  image,
  featured = false,
}: ArticleCardProps) {
  return (
    <article className="glass-panel card-lift group overflow-hidden rounded-2xl">
      <div className={featured ? "aspect-[16/10] overflow-hidden" : "aspect-[16/9] overflow-hidden"}>
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
        />
      </div>
      <div className={featured ? "p-6" : "p-5"}>
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-300">
          <span className="rounded-full border border-teal-300/25 bg-teal-300/10 px-3 py-1 text-teal-200">
            {category}
          </span>
          <span>{readTime}</span>
        </div>
        <h3 className="mt-4 text-xl font-semibold leading-snug text-white">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
      </div>
    </article>
  );
}
