export function Features() {
  const features = [
    {
      title: "Project workspace",
      desc: "Import an IPA or unpacked .app directory. Each project lives in its own workspace and can have its name, bundle ID and icon edited directly.",
    },
    {
      title: "Signing & packaging",
      desc: "Pending changes, packaging and signing in a single pass. Sign an existing IPA only, or trigger install only — your call.",
    },
    {
      title: "Background queue",
      desc: "Long jobs hand off to a queue and keep running, with progress on Dynamic Island and the Lock Screen Live Activity.",
    },
    {
      title: "Certificate manager",
      desc: "Centralized P12 + provisioning profile management. Auto-pairing, expiry / Team / UID at a glance, on-demand revocation lookup.",
    },
    {
      title: "File manager",
      desc: "Comfortable browsing: copy, move, compress, extract, search, hex view, Mach-O editing — all built in.",
    },
    {
      title: "LAN transfer",
      desc: "One tap to start a web upload / download server. Any browser on the same Wi-Fi can hit the workspace.",
    },
    {
      title: "System integration",
      desc: 'Share sheet, "Open in LCSign", Dynamic Island Live Activity and local notifications.',
    },
    {
      title: "Personalization",
      desc: "Custom accent color, app icon, and a subtle versioned watermark in the Dynamic Island area.",
    },
    {
      title: "Multilingual",
      desc: "Built-in support for Simplified Chinese, Traditional Chinese, English and Vietnamese — ready for users worldwide.",
    },
  ];

  return (
    <section id="features" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="kicker">Features</div>
        <h2 className="display mt-4 text-[34px] leading-[1.15] text-ink">
          <span className="text-bitan-500">restrained</span> toolkit
          <br />
          holding everything you actually use.
        </h2>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          Signing, injection, file work — three high-frequency chores, made comfortable.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-bitan-200/50 bg-white p-5">
              <h3 className="text-[17px] font-semibold tracking-tight text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-mute">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
