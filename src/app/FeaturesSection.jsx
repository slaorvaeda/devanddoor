import { featureCards } from './data';

export default function FeaturesSection({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section id="features" className="w-full">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2
          className={`text-3xl font-semibold transition-colors duration-500 md:text-4xl ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Power up your online presence.
        </h2>
        <p
          className={`max-w-2xl text-base transition-colors duration-500 md:text-lg ${
            isDark ? 'text-white/60' : 'text-[#5B3F8A]'
          }`}
        >
          Unlock credibility, engage authentically, and monetize with AI-backed guardrails tailored for modern creators and teams.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {featureCards.map((feature) => (
          <div
            key={feature.title}
            className={`group rounded-3xl border p-8 text-left transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 text-white shadow-[0_25px_70px_rgba(21,6,45,0.35)] hover:border-white/20 hover:bg-white/10'
                : 'border-purple-100 bg-white/90 text-[#1C0F2F] shadow-[0_25px_60px_rgba(187,156,236,0.25)] hover:border-purple-200 hover:bg-white'
            }`}
          >
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-[#2D1B46]'}`}>
              {feature.title}
            </h3>
            <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-white/60' : 'text-[#5B3F8A]'}`}>
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

