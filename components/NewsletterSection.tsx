export function NewsletterSection() {
  return (
    <section id="newsletter" className="px-5 py-16 md:px-8 md:py-24">
      <div className="glass-panel mx-auto max-w-5xl rounded-[2rem] p-6 md:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
              Newsletter
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white md:text-5xl">
              Get the creator tech brief
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              One clean email with useful AI tools, practical workflows, and digital product ideas.
            </p>
          </div>
          <form className="rounded-2xl border border-white/10 bg-white/[0.06] p-3">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="min-h-12 flex-1 rounded-full border border-white/10 bg-slate-950/70 px-5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-teal-300/70"
              />
              <button
                type="button"
                className="min-h-12 rounded-full bg-white px-5 text-sm font-bold text-slate-950 transition hover:bg-teal-200"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
