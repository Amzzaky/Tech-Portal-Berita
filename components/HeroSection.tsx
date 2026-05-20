export function HeroSection() {
  return (
    <section id="home" className="relative px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_18px_rgba(45,212,191,0.85)]" />
            Weekly tools for sharper creator workflows
          </div>
          <h1 className="mt-8 max-w-5xl text-4xl font-semibold leading-tight text-white md:text-6xl lg:text-7xl">
            Tech Tips, AI Tools & Digital Products for Modern Creators
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            Discover useful tools, workflows, and digital strategies for creators and online business.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#articles"
              className="inline-flex items-center justify-center rounded-full bg-teal-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-200"
            >
              Explore Articles
            </a>
            <a
              href="#resources"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/15"
            >
              Free Resources
            </a>
          </div>
        </div>

        <div className="animate-fade-up-delay glass-panel rounded-[2rem] p-4">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-400">Creator dashboard</p>
                <p className="mt-1 text-xl font-semibold text-white">This week</p>
              </div>
              <span className="rounded-full bg-teal-300/10 px-3 py-1 text-xs font-semibold text-teal-200">
                Live
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {["AI research", "Post outline", "Lead magnet", "Launch page"].map((item, index) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-sm text-slate-400">Step 0{index + 1}</p>
                  <p className="mt-2 font-semibold text-white">{item}</p>
                  <div className="mt-4 h-2 rounded-full bg-white/10">
                    <div
                      className="h-2 rounded-full bg-teal-300"
                      style={{ width: `${88 - index * 14}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-indigo-300/20 bg-indigo-300/10 p-5">
              <p className="text-sm font-medium text-indigo-100">Next article idea</p>
              <p className="mt-2 text-2xl font-semibold text-white">
                Automate your creator workflow with 5 simple tools
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
