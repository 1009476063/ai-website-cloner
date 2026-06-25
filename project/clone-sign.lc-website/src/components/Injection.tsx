export function Injection() {
  return (
    <section id="injection" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="kicker">Injection</div>
        <h2 className="display mt-4 text-[34px] leading-[1.15] text-ink">
          Plugin import, <span className="italic text-bitan-500">compatibility</span>
          <br />
          in practice.
        </h2>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          dylib / deb / ZIP bundles dropped in as-is. Target the main executable, an extension, or any framework. Visible, editable, reversible — before you ship.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
            <div className="text-[14px] font-semibold tracking-tight text-ink">Bulk import</div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink-mute">
              Drop dylib / deb / ZIP archives directly. Inner resources are unpacked and recognized automatically.
            </p>
          </div>
          <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
            <div className="text-[14px] font-semibold tracking-tight text-ink">Two modes</div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink-mute">
              Classic injection through the main binary, or controlled injection via LoadControl. Switch on demand.
            </p>
          </div>
          <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
            <div className="text-[14px] font-semibold tracking-tight text-ink">Path targeting</div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink-mute">
              Aim each plugin at the main app, an extension, or any specific framework.
            </p>
          </div>
          <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
            <div className="text-[14px] font-semibold tracking-tight text-ink">Side by side</div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink-mute">
              Fully compatible with traditional LC_LOAD_DYLIB linkage and the new framework-based injection at the same time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
