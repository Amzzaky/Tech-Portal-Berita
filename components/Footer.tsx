import { navLinks, socialLinks } from "@/data/site-content";

export function Footer() {
  return (
    <footer id="about" className="border-t border-white/10 px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">CreatorOS</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
            Tech tips, AI tools, digital products, and creator workflows for building smarter online.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-300">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="grid h-10 min-w-10 place-items-center rounded-full border border-white/10 bg-white/5 px-3 text-sm font-semibold text-slate-200 transition hover:border-teal-300/30 hover:bg-teal-300/10"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
