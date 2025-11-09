import Image from 'next/image';
import { tabs } from './data';

export default function TabbedShowcase({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      id="tabbed"
      className={`relative w-full overflow-hidden rounded-[32px] border p-10 shadow-[0_45px_120px_rgba(21,6,45,0.6)] backdrop-blur-[22px] transition-colors duration-500 ${
        isDark
          ? 'border-white/10 bg-[radial-gradient(circle_at_top,#201034_0%,#0E041C_55%,rgba(7,1,15,0.85)_100%)]'
          : 'border-purple-100/70 bg-[radial-gradient(circle_at_top,#FFFFFF_0%,#F5EEFF_55%,rgba(249,245,255,0.9)_100%)] shadow-[0_40px_110px_rgba(180,150,230,0.35)]'
      }`}
      data-aos="fade-up"
      data-aos-delay="180"
    >
      <div
        className={`pointer-events-none absolute inset-0 -z-10 transition-all duration-500 ${
          isDark
            ? 'bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.45)_0%,rgba(7,1,15,0)_60%)]'
            : 'bg-[radial-gradient(circle_at_top_left,rgba(224,195,252,0.6)_0%,rgba(255,255,255,0)_70%)]'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-[-10%] -z-10 h-full w-[95%] transition-all duration-500 ${
          isDark
            ? 'bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.55)_0%,rgba(7,1,15,0)_70%)]'
            : 'bg-[radial-gradient(circle_at_center,rgba(210,173,255,0.6)_0%,rgba(248,245,255,0)_75%)]'
        }`}
      />

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className={`relative flex w-full max-w-2xl items-center gap-3 rounded-full border px-6 py-3 text-sm backdrop-blur transition-colors duration-500 ${
              isDark
                ? 'border-white/15 bg-black/40 text-white/70'
                : 'border-purple-100 bg-white/90 text-[#53307E] shadow-[0_15px_40px_rgba(182,152,230,0.25)]'
            }`}
            data-aos="fade-up"
            data-aos-delay="220"
          >
            <span className={isDark ? 'text-white/40' : 'text-[#8D69C2]'}>https://</span>
            <span className={isDark ? 'text-white/90' : 'text-[#36125D]'}>cogitolayer.com/yourdomain</span>
            <span
              className={`absolute inset-y-0 right-2 flex items-center justify-center rounded-full px-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-500 ${
                isDark
                  ? 'bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED] text-white'
                  : 'bg-gradient-to-r from-[#F4ECFF] via-[#E0C3FC] to-[#C084FC] text-[#37125D] shadow-[0_0_25px_rgba(199,160,245,0.4)]'
              }`}
            >
              expose
            </span>
          </div>
          <div
            className={`flex items-center gap-3 self-end rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 text-white/70'
                : 'border-purple-100 bg-white text-[#563080] shadow-[0_8px_30px_rgba(190,156,238,0.3)]'
            }`}
            data-aos="fade-up"
            data-aos-delay="240"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full ${
                isDark ? 'bg-black/50 text-white/60' : 'bg-purple-100 text-[#6F45A6]'
              }`}
            >
              ⌘
            </span>
            Add to Browser
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[220px_1.35fr_300px]">
          <aside
            className={`rounded-2xl border p-4 transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-black/30'
                : 'border-purple-100 bg-white/85 shadow-[0_18px_50px_rgba(185,152,232,0.25)]'
            }`}
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <h3
              className={`px-2 text-xs font-semibold uppercase tracking-[0.3em] transition-colors duration-500 ${
                isDark ? 'text-white/40' : 'text-[#8F6BC5]'
              }`}
            >
              Spaces
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {tabs.map((tab) => (
                <li key={tab}>
                  <button
                    type="button"
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 transition ${
                      tab === 'Instant Reviews'
                        ? isDark
                          ? 'bg-gradient-to-r from-[#C084FC]/70 via-[#A855F7]/70 to-[#7C3AED]/70 text-white shadow-[0_15px_40px_rgba(168,85,247,0.45)]'
                          : 'bg-gradient-to-r from-[#F4ECFF] via-[#E0C3FC] to-[#D8B4FE] text-[#36125D] shadow-[0_15px_40px_rgba(202,173,250,0.45)]'
                        : isDark
                        ? 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                        : 'bg-white/60 text-[#5C2D92] hover:bg-white hover:text-[#37125D] shadow-[0_10px_30px_rgba(185,152,232,0.2)]'
                    }`}
                  >
                    <span>{tab}</span>
                    <span className={isDark ? 'text-xs text-white/40' : 'text-xs text-[#8F6BC5]'}>→</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <main className="flex flex-col gap-6" data-aos="zoom-in" data-aos-delay="240">
            <div
              className={`rounded-3xl border p-6 shadow-[0_25px_70px_rgba(33,12,71,0.35)] transition-colors duration-500 ${
                isDark
                  ? 'border-white/10 bg-white/5 text-white'
                  : 'border-purple-100 bg-white/90 text-[#1C0F2F] shadow-[0_25px_70px_rgba(182,152,230,0.3)]'
              }`}
            >
              <div
                className={`flex items-center gap-3 text-xs uppercase tracking-[0.3em] transition-colors duration-500 ${
                  isDark ? 'text-white/40' : 'text-[#8F6BC5]'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${isDark ? 'bg-[#8A6BFF]' : 'bg-[#A855F7]'}`} />
                Instant Reviews
              </div>
              <h3 className="mt-4 text-2xl font-semibold">The backstage layer behind every page.</h3>
              <p
                className={`mt-3 text-sm leading-relaxed transition-colors duration-500 ${
                  isDark ? 'text-white/70' : 'text-[#5B3F8A]'
                }`}
              >
                Peel back the noise and see verified insights from the people who matter most. React instantly, surface receipts, and steer the narrative with proof.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
              <div
                className={`relative overflow-hidden rounded-3xl border p-8 text-white shadow-[0_35px_90px_rgba(86,33,150,0.4)] transition-colors duration-500 ${
                  isDark
                    ? 'border-white/10 bg-gradient-to-br from-[#1F163A] via-[#2E1E4F] to-[#0D0719]'
                    : 'border-purple-100 bg-gradient-to-br from-[#F0E7FF] via-[#E5D7FF] to-[#D9C6FF] text-[#2D1B46] shadow-[0_35px_90px_rgba(191,162,244,0.35)]'
                }`}
                data-aos="zoom-in"
                data-aos-delay="280"
              >
                <div
                  className={`pointer-events-none absolute -top-12 right-16 h-32 w-32 rounded-full blur-2xl transition-colors duration-500 ${
                    isDark
                      ? 'bg-[radial-gradient(circle,rgba(168,85,247,0.55)_0%,rgba(124,58,237,0)_70%)]'
                      : 'bg-[radial-gradient(circle,rgba(222,197,255,0.7)_0%,rgba(192,160,245,0)_70%)]'
                  }`}
                />
                <div
                  className={`pointer-events-none absolute -bottom-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-3xl transition-colors duration-500 ${
                    isDark
                      ? 'bg-[radial-gradient(circle,rgba(147,51,234,0.5)_0%,rgba(40,12,72,0)_75%)]'
                      : 'bg-[radial-gradient(circle,rgba(210,173,255,0.6)_0%,rgba(235,220,255,0)_80%)]'
                  }`}
                />
                <div
                  className={`relative mx-auto mt-2 flex h-40 w-40 items-center justify-center rounded-[26px] border shadow-inner transition-colors duration-500 ${
                    isDark
                      ? 'border-white/20 bg-white/10'
                      : 'border-purple-200 bg-white/70'
                  }`}
                >
                  <div
                    className={`h-24 w-24 rounded-full transition-colors duration-500 ${
                      isDark
                        ? 'bg-[radial-gradient(circle_at_30%_30%,#D8B4FE_0%,#8B5CF6_48%,#4C1D95_95%)]'
                        : 'bg-[radial-gradient(circle_at_30%_30%,#F1E4FF_0%,#D0B5FF_48%,#A67AF5_95%)]'
                    }`}
                  />
                </div>
                <p
                  className={`relative mt-6 text-sm transition-colors duration-500 ${
                    isDark ? 'text-white/80' : 'text-[#4B2A74]'
                  }`}
                >
                  Bot Detection flags synthetic chatter before it reaches your community, keeping every thread real.
                </p>
              </div>

              <div className="flex flex-col gap-6" data-aos="fade-left" data-aos-delay="260">
                <div
                  className={`rounded-3xl border p-6 transition-colors duration-500 ${
                    isDark
                      ? 'border-white/10 bg-white/5 text-white/70'
                      : 'border-purple-100 bg-white/90 text-[#503175] shadow-[0_18px_50px_rgba(190,156,238,0.25)]'
                  }`}
                >
                  <h4 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-[#2D1B46]'}`}>Credibility Vault</h4>
                  <p className={`mt-2 text-sm ${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>
                    Lock in receipts, media, and testimonies. Share selectively or keep them private while you build proof of work.
                  </p>
                </div>
                <div
                  className={`rounded-3xl border p-6 transition-colors duration-500 ${
                    isDark
                      ? 'border-white/10 bg-white/5 text-white/70'
                      : 'border-purple-100 bg-white/90 text-[#503175] shadow-[0_18px_50px_rgba(190,156,238,0.25)]'
                  }`}
                >
                  <h4 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-[#2D1B46]'}`}>Advice Channels</h4>
                  <p className={`mt-2 text-sm ${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>
                    Host premium Q&A rooms, drop paid notes, and spotlight your most trusted co-creators.
                  </p>
                </div>
              </div>
            </div>
          </main>

          <aside
            className={`flex flex-col gap-6 rounded-3xl border p-6 transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 text-white/80'
                : 'border-purple-100 bg-white/90 text-[#4B2A74] shadow-[0_25px_70px_rgba(190,156,238,0.32)]'
            }`}
            data-aos="fade-left"
            data-aos-delay="220"
          >
            <div>
              <p
                className={`text-xs uppercase tracking-[0.3em] transition-colors duration-500 ${
                  isDark ? 'text-white/40' : 'text-[#8F6BC5]'
                }`}
              >
                Creator Spotlight
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Image
                  src="/window.svg"
                  alt="Creator avatar"
                  width={40}
                  height={40}
                  className={`rounded-full border transition-colors duration-500 ${
                    isDark
                      ? 'border-white/30 bg-white/10'
                      : 'border-purple-100 bg-white/80'
                  }`}
                />
                <div>
                  <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-[#2D1B46]'}`}>Talia Taylor</p>
                  <p className={`text-xs ${isDark ? 'text-white/60' : 'text-[#7A56AF]'}`}>Founder • Moderator</p>
                </div>
              </div>
            </div>
            <blockquote className={`text-sm leading-relaxed ${isDark ? 'text-white/75' : 'text-[#5B3F8A]'}`}>
              “Company gives me an entire private layer to talk with my audience. No spam, no bots — just verified people ready to build.”
            </blockquote>
            <div
              className={`rounded-2xl border px-4 py-3 text-xs transition-colors duration-500 ${
                isDark
                  ? 'border-white/10 bg-black/40 text-white/50'
                  : 'border-purple-100 bg-white text-[#5C2D92] shadow-[0_12px_40px_rgba(190,156,238,0.25)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Real-time queue</span>
                <span className={isDark ? 'text-white/30' : 'text-[#8F6BC5]'}>12 online</span>
              </div>
              <div className={`mt-3 grid gap-3 ${isDark ? 'text-white/70' : 'text-[#5C2D92]'}`}>
                <div className="flex items-center justify-between">
                  <span>Incoming reviews</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.25em] ${
                      isDark ? 'bg-white/10 text-white/60' : 'bg-purple-100 text-[#5C2D92]'
                    }`}
                  >
                    live
                  </span>
                </div>
                <div className="h-1 rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full ${
                      isDark
                        ? 'w-2/3 bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED]'
                        : 'w-2/3 bg-gradient-to-r from-[#F4ECFF] via-[#E0C3FC] to-[#C084FC]'
                    }`}
                  />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

