import { developerBuildSteps } from './data';

export default function DeveloperBuildSteps({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="w-full" id="build" data-aos="fade-up" data-aos-delay="220">
      <div
        className={`relative overflow-hidden rounded-[32px] border p-10 transition-colors duration-500 md:p-14 ${
          isDark
            ? 'border-white/10 bg-[radial-gradient(circle_at_top_left,#1B102F_0%,rgba(9,0,22,0.92)_70%)] text-white shadow-[0_25px_90px_rgba(20,8,45,0.55)]'
            : 'border-purple-100 bg-[radial-gradient(circle_at_top_left,#FFFFFF_0%,rgba(244,238,255,0.94)_75%)] text-[#1C0F2F] shadow-[0_25px_90px_rgba(186,156,233,0.3)]'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div
            className={`absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b ${
              isDark ? 'from-transparent via-white/20 to-transparent' : 'from-transparent via-[#8F6BC5]/35 to-transparent'
            } md:block`}
          />
          <div
            className={`absolute -top-24 left-16 h-64 w-64 rounded-full bg-gradient-to-br ${
              isDark ? 'from-[#F472B6]/15 via-[#7C3AED]/25 to-[#312E81]/30' : 'from-[#FBCFE8]/45 via-[#DDD6FE]/45 to-[#C4B5FD]/40'
            } blur-[120px]`}
          />
          <div
            className={`absolute -bottom-16 right-10 h-52 w-52 rounded-full bg-gradient-to-br ${
              isDark ? 'from-[#22D3EE]/20 via-[#7C3AED]/20 to-[#C084FC]/30' : 'from-[#A5F3FC]/45 via-[#D6BCFA]/45 to-[#FDE68A]/40'
            } blur-[120px]`}
          />
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl">
            <p
              className={`text-xs uppercase tracking-[0.32em] transition-colors duration-500 ${
                isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
              }`}
            >
              Build fast
            </p>
            <h2 className="text-4xl font-semibold md:text-[44px]">From sandbox to production in three moves.</h2>
            <p className={`mt-4 text-base ${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>
              Templates, infrastructure guardrails, and observability baked in. Follow the golden path or customize every
              call—the platform stays orchestrated for you.
            </p>
          </div>

          <div
            className={`grid w-full max-w-xl gap-6 rounded-3xl border px-6 py-6 transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 shadow-[0_20px_70px_rgba(19,7,40,0.55)]'
                : 'border-purple-100 bg-white shadow-[0_20px_70px_rgba(186,156,233,0.28)]'
            }`}
          >
            {developerBuildSteps.map(({ step, title, description }) => (
              <article
                key={title}
                className={`relative flex gap-4 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-current/15 ${
                  isDark ? 'hover:bg-white/5' : 'hover:bg-[#F8F4FF]'
                }`}
              >
                <span
                  className={`flex h-12 w-12 flex-none items-center justify-center rounded-2xl text-sm font-semibold ${
                    isDark
                      ? 'bg-white/10 text-white shadow-[0_18px_40px_rgba(17,6,36,0.55)]'
                      : 'bg-[#E8DAFB] text-[#4F2A84] shadow-[0_18px_45px_rgba(186,156,233,0.35)]'
                  }`}
                >
                  {step}
                </span>
                <div className="flex flex-col">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className={`text-sm ${isDark ? 'text-white/65' : 'text-[#5B3F8A]'}`}>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

