import { SectionHeader } from "@/components/SectionHeader";
import { tools } from "@/data/site-content";

export function ToolsSection() {
  return (
    <section id="tools" className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Recommended Tools"
          title="A lean stack for better output"
          description="Apps and platforms that help creators research, build, publish, automate, and sell online."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <div key={tool.name} className="glass-panel card-lift rounded-2xl p-6">
              <div className="mb-6 flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-lg font-bold text-teal-200">
                  {tool.name.slice(0, 2)}
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                  {tool.label}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white">{tool.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
