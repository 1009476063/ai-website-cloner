export function LoadControlEngine() {
  return (
    <section id="engine" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="kicker">LoadControl Engine</div>
        <h2 className="display mt-4 text-[34px] leading-[1.15] text-ink">
          Injection engine, <span className="italic text-bitan-500">plugin control</span>
        </h2>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          Toggle, reorder, inspect, debug. Boot logs, crash traces and AI-assisted analysis are all built in. Visible. Reversible.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: Feature cards + Stats */}
          <div className="space-y-6">
            <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
              <div className="text-[14px] font-semibold tracking-tight text-ink">Tap to enable</div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-mute">
                Toggle each dylib in-app. Takes effect on next launch — no re-signing required.
              </p>
            </div>
            <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
              <div className="text-[14px] font-semibold tracking-tight text-ink">Custom order</div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-mute">
                Reorder dynamic libraries so dependencies load exactly the way you expect.
              </p>
            </div>
            <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
              <div className="text-[14px] font-semibold tracking-tight text-ink">Crash self-heal</div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-mute">
                On repeated crashes, the prime suspect plugin is auto-disabled — no infinite-relaunch nightmare.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
                <div className="display text-[26px] leading-none text-bitan-500 sm:text-[30px]">Instant</div>
                <div className="mt-1.5 text-[11px] uppercase tracking-kicker text-ink-mute">Toggle effect</div>
                <div className="mt-0.5 text-[13px] font-medium text-ink-mute">min</div>
              </div>
              <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
                <div className="display text-[26px] leading-none text-bitan-500 sm:text-[30px]">≥ 3</div>
                <div className="mt-1.5 text-[11px] uppercase tracking-kicker text-ink-mute">Crash window</div>
                <div className="mt-0.5 text-[13px] font-medium text-ink-mute">Self-heal trigger</div>
              </div>
            </div>
          </div>

          {/* Right: Terminal + Settings panel */}
          <div className="space-y-6">
            {/* Quote */}
            <div className="rounded-xl border border-bitan-200/50 bg-white p-5">
              <p className="text-[15px] italic leading-relaxed text-ink">
                When a plugin breaks, why, and how to recover.
              </p>
              <p className="mt-1 text-[12px] text-ink-mute">
                LoadControl wants those three answers to be obvious.
              </p>
            </div>

            {/* Terminal mockup */}
            <div className="overflow-hidden rounded-xl border border-bitan-700 bg-bitan-700">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="font-mono text-[10.5px] uppercase tracking-kicker text-white/55">startup.log</span>
                <span className="text-[10.5px] text-white/40">2 entries</span>
              </div>
              <pre className="flex-1 overflow-x-auto whitespace-pre px-4 py-3 font-mono text-[11px] leading-relaxed text-white/80">
{`[00:28:42] ==== LoadControl init ====
[00:28:42] scanning App.app/Frameworks
[00:28:42] loaded FLEX.dylib      -> 0x39723c550
[00:28:42] loaded Reveal.dylib    -> 0x39723dbd0
[00:28:42] crash handlers installed (NSException + 6)
[00:28:46] NSException handler re-armed
[00:28:46] ==== done: 2 entries ====`}
              </pre>
            </div>

            {/* Settings panel */}
            <div className="overflow-hidden rounded-xl border border-bitan-200/50 bg-white">
              <div className="flex items-center justify-between border-b border-bitan-200/30 px-4 py-3">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-kicker text-ink-mute">LoadControl</div>
                  <div className="text-[11px] text-ink-mute">Enabled</div>
                </div>
              </div>
              <div className="px-4 py-3">
                <div className="mb-2 text-[11px] font-medium uppercase tracking-kicker">Sideloaded dylibs</div>
                <div className="space-y-2">
                  {["FLEX.dylib", "Reveal.dylib", "Inspector.dylib", "NetMon.dylib", "Logger.dylib"].map((name) => (
                    <div key={name} className="flex items-center justify-between">
                      <span className="truncate font-mono text-[13px] font-medium text-ink">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-bitan-200/30 px-4 py-3">
                <div className="mb-2 text-[11px] font-medium uppercase tracking-kicker">Settings</div>
                <div className="space-y-2">
                  <div className="text-[13px] font-medium text-amber-900">Disable suspicious plugin on crash</div>
                  <p className="px-1 text-[11px] leading-relaxed text-ink-mute">
                    On crash the first dylib in the stack is auto-disabled;
                  </p>
                  <div className="text-[13px] font-medium text-amber-900">Disable all on repeated crashes</div>
                  <p className="px-1 text-[11px] leading-relaxed text-ink-mute">
                    ≥ 3 crashes in 2 minutes triggers full disable (safe mode).
                  </p>
                </div>
              </div>
              <div className="border-t border-bitan-200/30 px-4 py-3">
                <div className="mb-2 text-[11px] font-medium uppercase tracking-kicker">Logs</div>
                <div className="space-y-1.5">
                  <div>
                    <div className="text-[13px] font-medium text-ink">Startup log</div>
                    <div className="mt-0.5 text-[11px] text-ink-mute">Order &amp; addresses</div>
                  </div>
                  <div>
                    <div className="text-[13px] font-medium text-amber-700">Crash log</div>
                    <div className="mt-0.5 text-[11px] text-amber-600/80">Stack parse · AI locate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
