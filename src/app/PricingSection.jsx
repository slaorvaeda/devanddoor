import { pricingPlans } from './data';

export default function PricingSection({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      id="pricing"
      className={`relative w-full transition-colors duration-500 ${
        isDark ? 'text-white' : 'text-[#1C0F2F]'
      }`}
      data-aos="fade-up"
      data-aos-delay="220"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div
          className={`h-[420px] w-[420px] rounded-full blur-[140px] transition-colors duration-500 ${
            isDark
              ? 'bg-[radial-gradient(circle,#C084FC_0%,rgba(16,4,32,0)_85%)] opacity-50'
              : 'bg-[radial-gradient(circle,#E7D7FF_0%,rgba(245,235,255,0)_85%)] opacity-70'
          }`}
        />
        <div
          className={`absolute h-[520px] w-[520px] rounded-full blur-[160px] transition-colors duration-500 ${
            isDark
              ? 'bg-[radial-gradient(circle,#A855F7_0%,rgba(12,2,25,0)_90%)] opacity-40'
              : 'bg-[radial-gradient(circle,#DCC3FF_0%,rgba(238,226,255,0)_90%)] opacity-55'
          }`}
        />
        <div
          className={`absolute h-[620px] w-[620px] rounded-full blur-[180px] transition-colors duration-500 ${
            isDark
              ? 'bg-[radial-gradient(circle,#7C3AED_0%,rgba(8,1,18,0)_95%)] opacity-30'
              : 'bg-[radial-gradient(circle,#C9A8FF_0%,rgba(231,214,255,0)_95%)] opacity-45'
          }`}
        />
      </div>

      <div className="flex flex-col items-center gap-4 text-center" data-aos="fade-up" data-aos-delay="240">
        <h2 className="text-3xl font-semibold md:text-4xl">Pricing</h2>
        <p className={`max-w-xl text-base transition-colors duration-500 ${isDark ? 'text-white/60' : 'text-[#5B3F8A]'}`}>
          Get started for free, upgrade anytime for advanced features.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3" data-aos="fade-up" data-aos-delay="280">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col gap-6 rounded-3xl border p-8 shadow-[0_25px_80px_rgba(21,6,45,0.4)] transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5'
                : 'border-purple-100 bg-white/90 text-[#1C0F2F] shadow-[0_25px_80px_rgba(187,156,236,0.3)]'
            } ${
              plan.isHighlighted
                ? isDark
                  ? 'ring-2 ring-[#C084FC]/80 ring-offset-2 ring-offset-[#07010F]'
                  : 'ring-2 ring-[#D0B5FF]/70 ring-offset-2 ring-offset-[#F8F5FF] shadow-[0_30px_90px_rgba(200,170,245,0.35)]'
                : ''
            }`}
          >
            <div>
              <p
                className={`text-sm uppercase tracking-[0.3em] transition-colors duration-500 ${
                  isDark ? 'text-white/50' : 'text-[#8F6BC5]'
                }`}
              >
                {plan.name}
              </p>
              <p className="mt-4 text-3xl font-semibold">{plan.price}</p>
            </div>
            <ul className={`flex flex-1 flex-col gap-3 text-sm transition-colors duration-500 ${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>
              {plan.description.map((line) => (
                <li key={line} className="flex items-center gap-3">
                  <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-[#A855F7]' : 'bg-[#C084FC]'}`} />
                  {line}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={`rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ${
                plan.isHighlighted
                  ? isDark
                    ? 'bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED] text-white shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:shadow-[0_0_50px_rgba(168,85,247,0.75)]'
                    : 'bg-gradient-to-r from-[#F4ECFF] via-[#E0C3FC] to-[#C084FC] text-[#36125D] shadow-[0_0_40px_rgba(199,160,245,0.5)] hover:shadow-[0_0_50px_rgba(199,160,245,0.65)]'
                  : isDark
                  ? 'border border-white/20 text-white/80 hover:border-white/40 hover:text-white'
                  : 'border border-purple-200 text-[#5C2D92] hover:border-purple-300 hover:text-[#37125D]'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

