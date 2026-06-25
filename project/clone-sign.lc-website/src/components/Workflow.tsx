export function Workflow() {
  const steps = [
    {
      step: "STEP",
      title: "Import",
      desc: "Bring IPA, dylibs and certificates into the workspace. Everything stays on your device.",
    },
    {
      step: "STEP",
      title: "Configure",
      desc: "Tweak name, identifier and icon; add or remove plugins. Every change is reversible.",
    },
    {
      step: "STEP",
      title: "Process",
      desc: "Sign and package in one tap, queueable in the background, progress mirrored on Live Activity.",
    },
    {
      step: "STEP",
      title: "Install",
      desc: "Install straight to the device when done, or export the IPA and share.",
    },
  ];

  return (
    <section id="workflow" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="kicker">Workflow</div>
        <h2 className="display mt-4 text-[34px] leading-[1.15] text-ink">
          From import to install,<br />
          every step is <span className="italic text-bitan-500">visible</span>
        </h2>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          LCSign breaks signing into clear steps — you always know where you are and what&apos;s left.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-xl border border-bitan-200/50 bg-white p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-kicker text-bitan-500">{s.step}</div>
              <div className="mt-1 font-mono text-[13px] text-bitan-500">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="display mt-3 text-[24px] leading-tight text-ink">{s.title}</h3>
              <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-ink-mute">{s.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-[12.5px] tracking-wide text-ink-mute">
          Everything happens inside LCSign. No tool-hopping required.
        </p>
      </div>
    </section>
  );
}
