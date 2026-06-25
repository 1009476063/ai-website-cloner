export function Identity() {
  const themes = [
    { name: "Bitan", label: "Default", color: "bg-bitan-500" },
    { name: "Jilan", label: "Icon 01", color: "bg-blue-500" },
    { name: "Luoxia", label: "Icon 02", color: "bg-amber-500" },
    { name: "Feiying", label: "Icon 03", color: "bg-pink-400" },
  ];

  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="kicker">Identity</div>
        <h2 className="display mt-4 text-[34px] leading-[1.15] text-ink">
          One style, four moods.
        </h2>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          Four hand-picked icon sets — Bitan green, Jilán blue, Luòxià amber, and Fēiyīng pink. Switch from the in-app theme picker so your home screen matches the day.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {themes.map((t) => (
            <div key={t.name} className="text-center">
              <div className={`mx-auto h-20 w-20 rounded-2xl ${t.color}`} />
              <div className="display mt-3 text-[20px] leading-tight text-ink sm:text-[22px]">{t.name}</div>
              <div className="mt-0.5 text-[11px] uppercase tracking-kicker text-ink-mute">{t.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
