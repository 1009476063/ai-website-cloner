export function FileManagement() {
  const fileItems = [
    { name: "DemoApp", desc: "Project workspace" },
    { name: "TestApp.ipa", desc: "12.4 MB · sign / install" },
    { name: "Tweak.app", desc: "openable bundle" },
    { name: "Assets.car", desc: "247 assets · browsable" },
    { name: "Reveal.dylib", desc: "Mach-O · editable deps" },
    { name: "Info.plist", desc: "Structured preview" },
    { name: "Resources.zip", desc: "Encrypted · enter password" },
  ];

  const tools = [
    {
      title: "Code & text editor",
      desc: "Syntax highlight, line numbers, code-symbol keyboard bar, system-level find & replace. From JSON, Swift, Python to entitlements / strings — edit them all in place.",
    },
    {
      title: "Hex editor",
      desc: "Any binary, side-by-side hex / ASCII columns, with quick offset, selection and byte-length info — handy for magic numbers, headers and embedded resources.",
    },
    {
      title: "Mach-O dependencies",
      desc: "See exactly which dylibs an executable links against, grouped by load command, add / remove / rewrite on the fly.",
    },
    {
      title: "Assets.car browsing",
      desc: "Crack open compiled iOS asset catalogs. Image grid with real dimensions and @2x / @3x maths, export per-image or whole bundle.",
    },
    {
      title: "All-format preview",
      desc: "Image / SVG / video / audio / Plist / text grouped by kind. Pinch-zoom, tile preview, multi-select export to a single ZIP.",
    },
    {
      title: "Archives & compression",
      desc: "ZIP (encrypted included), TAR, GZ, XZ, 7z, deb — all recognized. Multi-select to ZIP with 4 compression levels and an optional password.",
    },
  ];

  return (
    <section id="files" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="kicker">File Management</div>
        <h2 className="display mt-4 text-[34px] leading-[1.15] text-ink">
          Every file, <span className="italic text-bitan-500">ready locally</span>
        </h2>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          LCSign ships with a full file manager — descend into any depth, recursive search, multi-select, copy / cut / compress / extract. A developer-friendly editor with proper find &amp; replace; a hex editor; Mach-O dependency editing; Assets.car browsing — all native. Open transfer to upload and download from any device on the same Wi-Fi.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* File browser mockup */}
          <div className="overflow-hidden rounded-xl border border-bitan-200/50 bg-white">
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-bitan-200/30 px-4 py-2.5">
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold tracking-tight text-ink">Files</span>
                <span className="rounded-full bg-bitan-50 px-2 py-0.5 text-[10.5px]">Documents</span>
              </div>
              <span className="rounded-md px-1.5 py-0.5 text-[10.5px] uppercase">Name ↑</span>
            </div>

            {/* Search bar */}
            <div className="border-b border-bitan-200/30 px-4 py-2">
              <div className="text-[12px] text-ink-mute">Search files (recursive across nested folders)</div>
            </div>

            {/* File list */}
            <div className="divide-y divide-bitan-200/30">
              {fileItems.map((item) => (
                <div key={item.name} className="flex items-center justify-between px-4 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-ink">{item.name}</div>
                    <div className="mt-0.5 truncate text-[11.5px] text-ink-mute">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-bitan-200/30 px-4 py-2.5">
              <span className="text-[11px] text-ink-mute">7 items</span>
              <span className="text-[11px] text-ink-mute">Copy · Cut · Compress · Extract</span>
            </div>
          </div>

          {/* Right side: LAN Transfer + Tools */}
          <div className="space-y-6">
            {/* LAN Transfer card */}
            <div className="overflow-hidden rounded-xl bg-bitan-600 p-5 text-white">
              <div className="text-[11px] font-semibold uppercase tracking-kicker text-bitan-100">LAN Transfer</div>
              <div className="display mt-1 text-[20px] leading-tight">Local network transfer</div>
              <div className="mt-4 text-[10.5px] uppercase tracking-kicker text-bitan-100">Open browser</div>
              <div className="mt-1 font-mono text-[15px] tracking-tight">
                http://192.168.31.233<span className="text-bitan-100">:8088</span>
              </div>
              <div className="mt-3 space-y-1 text-[12px] text-bitan-100">
                <div>Server running</div>
                <div>Background-kept; transfer continues after you leave the app</div>
                <div>Upload, download, rename, delete</div>
              </div>
              <p className="relative mt-auto pt-6 text-[11.5px] leading-relaxed text-bitan-100">
                Ports 8088–8098 auto-selected. Traffic stays on your subnet — never the public internet, and nothing is uploaded.
              </p>
            </div>

            {/* Tool cards */}
            <div className="grid grid-cols-2 gap-4">
              {tools.slice(0, 4).map((tool) => (
                <div key={tool.title} className="rounded-xl border border-bitan-200/50 bg-white p-4">
                  <h3 className="text-[14.5px] font-semibold tracking-tight text-ink">{tool.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-mute">{tool.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
