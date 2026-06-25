export function Support() {
  return (
    <section id="support" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="kicker">Support</div>
        <h2 className="display mt-4 text-[34px] leading-[1.15] text-ink">
          If LCSign helped,<br />
          send a small <span className="text-bitan-500">echo</span> back.
        </h2>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-mute">
          LCSign is built and maintained by huami alone. Servers, domains and dev cost are all covered out of pocket. A donation, or just a quick email, goes a long way — tell me what worked and what could be better.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Donate */}
          <a href="/donate" className="group overflow-hidden rounded-xl bg-bitan-500 p-5 text-white transition-all hover:bg-bitan-600">
            <div className="text-[11px] font-semibold uppercase tracking-kicker text-bitan-100">Donate</div>
            <div className="display mt-1 text-[22px] leading-tight sm:text-[24px]">Buy the author a coffee</div>
            <p className="mt-5 text-sm leading-relaxed text-bitan-100 sm:text-[15px]">
              Alipay and WeChat supported. Every cup keeps LCSign moving.
            </p>
            <div className="relative mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium">
              Open donate page
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </a>

          {/* Community */}
          <a href="https://qm.qq.com/cgi-bin/qm/qr?k=hS-IXLsvhX7yYcOKcwb99p-ly7nRQnIW&jump_from=webapi&authKey=cm3aevYnx3bZoPIdJTm2xuu9e0BuMfnKdlDm0tgxDP3Fo0SZeqLiJiWRXmQFi0Aq" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-xl border border-bitan-200/50 bg-white p-5 transition-all hover:border-bitan-300">
            <div className="text-[11px] font-semibold uppercase tracking-kicker text-bitan-500">Community</div>
            <div className="display mt-1 text-[22px] leading-tight text-ink sm:text-[24px]">Join the QQ group</div>
            <p className="mt-5 text-sm leading-relaxed text-ink-mute sm:text-[15px]">
              Got questions? Let&apos;s figure it out. Got ideas? Let&apos;s talk.
            </p>
            <div className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-bitan-500">
              Join now
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </a>

          {/* Telegram */}
          <a href="https://t.me/huamidev" target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-xl border border-bitan-200/50 bg-white p-5 transition-all hover:border-bitan-300">
            <div className="text-[11px] font-semibold uppercase tracking-kicker text-bitan-500">Telegram</div>
            <div className="display mt-1 text-[22px] leading-tight text-ink sm:text-[24px]">Telegram channel</div>
            <p className="mt-5 text-sm leading-relaxed text-ink-mute sm:text-[15px]">
              @huamidev · Across time zones, united by the same passion.
            </p>
            <div className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-bitan-500">
              Open Telegram
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </a>

          {/* Contact */}
          <a href="mailto:huami1314@yahoo.com" className="group overflow-hidden rounded-xl border border-bitan-200/50 bg-white p-5 transition-all hover:border-bitan-300">
            <div className="text-[11px] font-semibold uppercase tracking-kicker text-bitan-500">Contact</div>
            <div className="display mt-1 text-[22px] leading-tight text-ink sm:text-[24px]">Email the author</div>
            <p className="mt-5 text-sm leading-relaxed text-ink-mute sm:text-[15px]">
              huami1314@yahoo.com — reach me directly with feedback and ideas.
            </p>
            <div className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-bitan-500">
              Compose
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
