import { navLinks } from "@/data/site-content";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050713]/70 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-5 py-4 md:px-8">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-teal-300/30 bg-teal-300/10 text-sm font-bold text-teal-200">
              CO
            </span>
            <span className="text-lg font-semibold tracking-tight text-white">CreatorOS</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#newsletter"
            className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-teal-300/40 hover:bg-teal-300/15"
          >
            Join Free
          </a>
        </div>

        <div className="mt-4 flex gap-5 overflow-x-auto pb-1 text-sm font-medium text-slate-300 md:hidden">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="shrink-0 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
