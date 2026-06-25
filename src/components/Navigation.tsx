"use client";

import { useState } from "react";

const productItems = [
  {
    title: "LoadControl Engine",
    desc: "Dynamic library injection & runtime control",
    href: "#engine",
  },
  {
    title: "In-App Update",
    desc: "One tap, always on the latest build",
    href: "#self-update",
  },
  {
    title: "All Features",
    desc: "Certificates, plugins, resources & install — one stop",
    href: "#features",
  },
  {
    title: "File Manager",
    desc: "Code / Hex editing · Mach-O · Assets.car · LAN transfer",
    href: "#files",
  },
  {
    title: "Workflow",
    desc: "From import to install in plain steps",
    href: "#workflow",
  },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-bitan-200/50 bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a href="/" className="text-[15px] font-semibold tracking-tight text-ink">
          LCSign
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          <a href="/" className="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:text-bitan-500">
            Home
          </a>

          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:text-bitan-500"
            >
              Product
              <svg className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {open && (
              <div className="absolute left-0 top-full z-50 mt-1 w-72 rounded-xl border border-bitan-200/50 bg-white p-2 shadow-lg">
                {productItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-bitan-50"
                  >
                    <div className="text-[13.5px] font-semibold text-ink">{item.title}</div>
                    <div className="mt-0.5 text-[12px] text-ink-mute">{item.desc}</div>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="/donate" className="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:text-bitan-500">
            Donate
          </a>
          <a href="https://res.lcsignx.com/LCSign.ipa?preview=download" className="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:text-bitan-500">
            Download
          </a>
          <a href="#support" className="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:text-bitan-500">
            About
          </a>
        </div>

        <a
          href="/donate"
          className="lift inline-flex items-center gap-1.5 rounded-full bg-bitan-500 px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-bitan-600"
        >
          Buy a coffee
        </a>
      </div>
    </nav>
  );
}
