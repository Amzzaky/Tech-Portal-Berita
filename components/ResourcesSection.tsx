import { resources } from "@/data/site-content";
import { SectionHeader } from "@/components/SectionHeader";

export function ResourcesSection() {
  return (
    <section id="resources" className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Free Resources"
          title="Templates to move faster"
          description="Download-style starter resources for planning content, using AI, and packaging digital products."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {resources.map((resource) => (
            <article key={resource.title} className="glass-panel card-lift rounded-2xl p-6">
              <span className="rounded-full bg-indigo-300/10 px-3 py-1 text-xs font-semibold text-indigo-100">
                {resource.type}
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-white">{resource.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{resource.description}</p>
              <a
                href="#newsletter"
                className="mt-6 inline-flex rounded-full border border-teal-300/30 px-4 py-2 text-sm font-semibold text-teal-100 transition hover:bg-teal-300/10"
              >
                Download
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
