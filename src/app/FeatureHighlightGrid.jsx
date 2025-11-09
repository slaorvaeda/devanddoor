import { featureCards } from './data';

export default function FeatureHighlightGrid({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="w-full" id="highlight">
      <div className="flex flex-col gap-6 text-center" data-aos="fade-up" data-aos-delay="160">
        <p
          className={`text-xs uppercase tracking-[0.32em] transition-colors duration-500 ${
            isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
          }`}
        >
          Product pillars
        </p>
        <h2
          className={`text-4xl font-semibold transition-colors duration-500 ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Everything you need to build trust around your web presence.
        </h2>
        <p
          className={`mx-auto max-w-3xl text-base transition-colors duration-500 ${
            isDark ? 'text-white/65' : 'text-[#5B3F8A]'
          }`}
        >
          Layer rich conversations, receipts, and monetization tools onto any website. Our feature stack keeps your community engaged while protecting your reputation.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3" data-aos="fade-up" data-aos-delay="220">
        {featureCards.map((feature) => (
          <article
            key={feature.title}
            className={`relative overflow-hidden rounded-3xl border p-8 transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 shadow-[0_35px_90px_rgba(17,6,35,0.45)]'
                : 'border-purple-100 bg-white shadow-[0_35px_90px_rgba(189,156,236,0.25)]'
            }`}
          >
            <div
              className={`absolute -top-20 right-8 h-32 w-32 rounded-full blur-3xl opacity-60 transition-colors duration-500 ${
                isDark
                  ? 'bg-[radial-gradient(circle,rgba(192,132,252,0.55)_0%,rgba(17,6,35,0)_70%)]'
                  : 'bg-[radial-gradient(circle,rgba(221,197,255,0.65)_0%,rgba(250,245,255,0)_75%)]'
              }`}
            />
            <div className="relative space-y-4 text-left">
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.28em] transition-colors duration-500 ${
                  isDark ? 'border-white/15 text-white/70' : 'border-purple-200 text-[#6F45A6]'
                }`}
              >
                Feature
              </span>
              <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-[#2D1B46]'}`}>
                {feature.title}
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-white/65' : 'text-[#5B3F8A]'}`}>
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
