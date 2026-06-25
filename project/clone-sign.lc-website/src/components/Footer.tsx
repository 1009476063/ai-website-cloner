export function Footer() {
  const sections = [
    { label: "Injection engine", href: "#engine" },
    { label: "In-app update", href: "#self-update" },
    { label: "Plugin import", href: "#injection" },
    { label: "All features", href: "#features" },
    { label: "File manager", href: "#files" },
    { label: "Workflow", href: "#workflow" },
  ];

  const contact = [
    { label: "Donate", href: "/donate" },
    {
      label: "Join QQ group",
      href: "https://qm.qq.com/cgi-bin/qm/qr?k=hS-IXLsvhX7yYcOKcwb99p-ly7nRQnIW&jump_from=webapi&authKey=cm3aevYnx3bZoPIdJTm2xuu9e0BuMfnKdlDm0tgxDP3Fo0SZeqLiJiWRXmQFi0Aq",
    },
    { label: "Telegram channel", href: "https://t.me/huamidev" },
    { label: "huami1314@yahoo.com", href: "mailto:huami1314@yahoo.com" },
  ];

  return (
    <footer className="border-t border-bitan-200/30 bg-bitan-700 px-5 py-12 text-white md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <span className="text-base font-semibold tracking-tight">LCSign</span>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">
              An on-device iOS packager &amp; signer. Every step runs on your device — quiet, unobtrusive, and never uploads your files.
            </p>
          </div>

          {/* Sections */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-kicker text-white/45">Sections</div>
            <div className="mt-4 space-y-2.5">
              {sections.map((s) => (
                <a key={s.href} href={s.href} className="block text-sm text-white/70 transition-colors hover:text-bitan-300">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-kicker text-white/45">Contact</div>
            <div className="mt-4 space-y-2.5">
              {contact.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-bitan-300"
                >
                  {c.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-white/40">
          <div className="flex items-center gap-2">
            <span>2026</span>
            <span>·</span>
            <span>huamidev</span>
            <span>·</span>
            <span>All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-bitan-300">Service Agreement</a>
            <a href="#" className="hover:text-bitan-300">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
