export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-bitan-200 bg-bitan-50 px-3 py-1 text-[12px] font-medium text-bitan-600">
          <span>Current version</span>
          <span className="font-mono text-bitan-500">1.1-7</span>
        </div>

        <h1 className="display text-[42px] leading-[1.1] text-ink sm:text-[56px]">
          <span className="block italic text-bitan-500">LCSign</span>
          <span>Signing</span>,<span className="text-ink-soft">, clean and elegant.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          An on-device iOS app packager &amp; signer. Certificates, plugins, resources and installation in one place — every step runs on your device.
        </p>

        <p className="mx-auto mt-7 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          A single shade of celadon. Quiet as paper.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#engine"
            className="lift inline-flex items-center justify-center gap-2 rounded-full bg-bitan-500 px-6 py-2.5 text-[14px] font-medium text-white transition-all hover:bg-bitan-600"
          >
            Meet the LoadControl engine
          </a>
          <a
            href="/install"
            className="lift inline-flex items-center justify-center gap-2 rounded-full border border-bitan-200 bg-white px-6 py-2.5 text-[14px] font-medium text-bitan-500 transition-all hover:bg-bitan-50"
          >
            Install
          </a>
        </div>

        <dl className="mx-auto mt-16 grid max-w-lg grid-cols-3 gap-6 text-left">
          <div>
            <dt className="text-xs uppercase tracking-kicker text-bitan-500">Workspace</dt>
            <dd className="mt-1 text-sm font-medium text-ink md:text-[15px]">Project-isolated</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-kicker text-bitan-500">Pipeline</dt>
            <dd className="mt-1 text-sm font-medium text-ink md:text-[15px]">Background queue</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-kicker text-bitan-500">Files app</dt>
            <dd className="mt-1 text-sm font-medium text-ink md:text-[15px]">All formats</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
