import Link from 'next/link';
import { developerHeroMetrics } from './data';

export default function DeveloperHero({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      className="relative w-full overflow-hidden rounded-[40px] border p-12 shadow-[0_50px_140px_rgba(21,6,45,0.55)] transition-colors duration-500 md:p-16"
      id="developers-hero"
      data-aos="fade-up"
      data-aos-delay="160"
    >
      <div
        className={`pointer-events-none absolute inset-0 -z-10 transition-colors duration-500 ${
          isDark
            ? 'bg-[radial-gradient(circle_at_top,#1B102F_0%,#090016_55%,rgba(7,1,15,0.92)_100%)]'
            : 'bg-[radial-gradient(circle_at_top,#FFFFFF_0%,#F4EEFF_55%,rgba(248,245,255,0.92)_100%)]'
        }`}
      />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.45)_0%,rgba(192,132,252,0)_70%)] blur-[120px]" />
      <div className="pointer-events-none absolute -left-36 top-1/4 h-64 w-64 rounded-full bg-gradient-to-br from-[#F472B6]/20 via-[#7C3AED]/25 to-[#312E81]/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-28 bottom-20 h-72 w-72 rounded-full bg-gradient-to-br from-[#22D3EE]/15 via-[#7C3AED]/20 to-[#A855F7]/35 blur-[120px]" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-12 text-center">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-[11px] uppercase tracking-[0.3em] transition-colors duration-500 ${
            isDark
              ? 'border-white/10 bg-white/10 text-[#C4B5FD]'
              : 'border-purple-200 bg-white text-[#6F45A6] shadow-[0_15px_40px_rgba(190,156,238,0.35)]'
          }`}
        >
          Developer Platform
        </span>
        <h1
          className={`text-5xl font-semibold leading-tight transition-colors duration-500 md:text-[68px] ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Build trust-native experiences with Cogito APIs.
        </h1>
        <p
          className={`max-w-3xl text-base leading-relaxed transition-colors duration-500 md:text-lg ${
            isDark ? 'text-white/70' : 'text-[#5B3F8A]'
          }`}
        >
          Drop our SDKs into any stack, automate credibility workflows, and stream proof-of-claim data wherever your users
          engage. Everything is typed, scalable, and ready for production.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/docs"
            className={`rounded-full px-8 py-3 text-sm font-semibold shadow-[0_18px_45px_rgba(168,85,247,0.55)] transition duration-300 hover:shadow-[0_20px_55px_rgba(168,85,247,0.75)] ${
              isDark
                ? 'bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED] text-white'
                : 'bg-gradient-to-r from-[#F4ECFF] via-[#E0C3FC] to-[#C084FC] text-[#36125D]'
            }`}
          >
            Explore docs
          </Link>
          <Link
            href="#sdk-showcase"
            className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition duration-300 ${
              isDark
                ? 'border-white/15 text-white/70 hover:border-white/35 hover:text-white'
                : 'border-purple-200 text-[#5C2D92] hover:border-purple-300 hover:text-[#37125D]'
            }`}
          >
            View SDKs
            <span className={isDark ? 'text-white/40' : 'text-[#8F6BC5]'}>↓</span>
          </Link>
        </div>
        <div
          className={`grid w-full gap-6 rounded-3xl border px-6 py-6 md:grid-cols-3 md:px-10 transition-colors duration-500 ${
            isDark
              ? 'border-white/10 bg-white/5 text-white/80'
              : 'border-purple-100 bg-white text-[#563080] shadow-[0_18px_50px_rgba(185,154,233,0.2)]'
          }`}
        >
          {developerHeroMetrics.map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-xs uppercase tracking-[0.26em] opacity-70">{label}</span>
              <span className="text-2xl font-semibold">{value}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`relative mt-4 w-full max-w-4xl overflow-hidden rounded-[28px] border transition-colors duration-500 ${
          isDark
            ? 'border-white/10 bg-black/40 text-[#E6D9FF] shadow-[0_40px_120px_rgba(25,10,48,0.55)]'
            : 'border-purple-100 bg-white text-[#3C1F63] shadow-[0_40px_120px_rgba(186,156,233,0.35)]'
        }`}
        data-aos="fade-up"
        data-aos-delay="220"
        >
        <div
          className={`flex items-center justify-between border-b px-6 py-3 text-xs uppercase tracking-[0.24em] ${
            isDark ? 'border-white/10 text-white/60' : 'border-purple-100 text-[#6F45A6]'
          }`}
        >
          <span>Live platform telemetry</span>
          <span className={isDark ? 'text-white/80' : 'text-[#4F2A84]'}>
            Updated <strong className="font-semibold">~3.4s</strong> ago
          </span>
        </div>
        <div className="relative flex flex-col gap-6 px-6 py-8 text-left md:flex-row md:gap-10">
          <div className="flex-1 space-y-3">
            <p className={`text-sm uppercase tracking-[0.24em] ${isDark ? 'text-white/60' : 'text-[#6F45A6]'}`}>Edge pulses</p>
            <div className="grid grid-cols-3 gap-3 text-sm">
              {developerHeroMetrics.map(({ label, value }) => (
                <div
                  key={`card-${label}`}
                  className={`rounded-2xl border px-4 py-4 text-left transition-colors duration-500 ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-purple-100 bg-[#F8F4FF]'
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.28em] opacity-60">{label}</p>
                  <p className="text-xl font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            className={`relative flex flex-1 flex-col gap-3 overflow-hidden rounded-3xl border p-6 font-mono text-xs ${
              isDark ? 'border-white/10 bg-black/40 text-[#C4B5FD]' : 'border-purple-100 bg-[#F7F2FF] text-[#50307D]'
            }`}
          >
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] opacity-70">
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
              Event stream
            </div>
            <div className="flex flex-col gap-1">
              <span>{'{'} timestamp: 18:42:11Z, event: 'review.published', latency: '38ms' {'}'}</span>
              <span>{'{'} timestamp: 18:42:12Z, event: 'credibility.score.updated', delta: '+0.8' {'}'}</span>
              <span>{'{'} timestamp: 18:42:13Z, event: 'payout.route', region: 'europe-west2' {'}'}</span>
            </div>
            <div className="mt-auto grid grid-cols-2 gap-3 text-[11px] uppercase tracking-[0.28em]">
              <div className="rounded-2xl border border-current/20 px-4 py-3 text-center">
                <span className="font-semibold">99.98%</span>
                <p className="mt-1 opacity-70">Uptime</p>
              </div>
              <div className="rounded-2xl border border-current/20 px-4 py-3 text-center">
                <span className="font-semibold">12 Regions</span>
                <p className="mt-1 opacity-70">Edge mesh</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

