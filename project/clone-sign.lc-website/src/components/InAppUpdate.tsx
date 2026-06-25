export function InAppUpdate() {
  return (
    <section id="self-update" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="kicker">In-App Update</div>
        <h2 className="display mt-4 text-[34px] leading-[1.15] text-ink">
          One tap, <span className="italic text-bitan-500">fully updated</span>
        </h2>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          Updates happen inside LCSign. Your workspace and settings stay untouched, and the app restarts itself when it&apos;s done.
        </p>

        <div className="mt-12 mx-auto max-w-lg">
          <div className="overflow-hidden rounded-xl border border-bitan-200/50 bg-white">
            {/* Header */}
            <div className="border-b border-bitan-200/30 px-5 py-4">
              <div className="display text-[20px] leading-tight text-ink">Auto update</div>
              <div className="mt-1.5 text-[12.5px] text-ink-mute">Preparing the new build…</div>
            </div>

            {/* Progress bar */}
            <div className="px-5 py-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-ink">Updating</span>
                <span className="font-mono text-bitan-500">72%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bitan-100">
                <div className="h-full w-[72%] rounded-full bg-bitan-500" />
              </div>
            </div>

            {/* Steps */}
            <div className="border-t border-bitan-200/30 px-5 py-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-ink-soft">Check for new version</span>
                <span className="text-[11px] text-ink-mute">Done</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-soft">Prepare update</span>
                <span className="text-[11px] text-ink-mute">Done</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-bitan-500">In progress</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-bitan-500">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-bitan-500 animate-pulse" />
                  Updating
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-mute">Finish install</span>
                <span className="text-[11px] text-ink-mute/70">Waiting</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
