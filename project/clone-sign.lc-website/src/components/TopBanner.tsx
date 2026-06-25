export function TopBanner() {
  return (
    <div className="relative z-30 border-b border-bitan-200/70 bg-gradient-to-r from-bitan-500 via-bitan-500 to-bitan-600 text-white">
      <div className="relative mx-auto flex max-w-6xl items-center justify-center gap-3 px-5 py-2.5 md:px-8">
        <p className="text-center text-[12.5px] font-semibold leading-snug text-white sm:text-[13px]">
          iOS 26 ready — open files directly into LCSign
        </p>
        <a
          href="#files"
          className="hidden shrink-0 items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white transition-colors hover:bg-white/25 sm:inline-flex"
        >
          See file management
        </a>
      </div>
    </div>
  );
}
