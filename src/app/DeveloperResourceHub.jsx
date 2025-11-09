import Link from 'next/link';
import { developerResources } from './data';

export default function DeveloperResourceHub({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="w-full" id="resources" data-aos="fade-up" data-aos-delay="260">
      <div className="flex flex-col gap-6 text-center">
        <p
          className={`text-xs uppercase tracking-[0.32em] transition-colors duration-500 ${
            isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
          }`}
        >
          Resources
        </p>
        <h2
          className={`text-4xl font-semibold transition-colors duration-500 ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Docs, patterns, and humans on call.
        </h2>
        <p
          className={`mx-auto max-w-2xl text-base transition-colors duration-500 ${
            isDark ? 'text-white/65' : 'text-[#5B3F8A]'
          }`}
        >
          Start with the quickstart, explore the reference, and join dedicated channels with engineers who ship the
          platform every day.
        </p>
      </div>

      <div className="relative mt-12 grid gap-6 md:grid-cols-2" data-aos="fade-up" data-aos-delay="300">
        <div
          className={`pointer-events-none absolute inset-0 -z-10 rounded-[36px] border transition-colors duration-500 ${
            isDark ? 'border-white/5' : 'border-purple-100'
          }`}
        />
        {developerResources.map(({ title, description, ctaLabel }) => (
          <article
            key={title}
            className={`group relative flex h-full flex-col gap-4 rounded-3xl border p-8 transition-all duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 text-white shadow-[0_25px_85px_rgba(18,6,40,0.5)] hover:border-white/20'
                : 'border-purple-100 bg-white text-[#1C0F2F] shadow-[0_25px_85px_rgba(186,156,233,0.25)] hover:border-purple-200'
            }`}
          >
            <div
              className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                isDark
                  ? 'bg-[radial-gradient(circle_at_top,rgba(192,132,252,0.24)_0%,rgba(120,70,200,0.1)_40%,rgba(16,5,32,0)_100%)]'
                  : 'bg-[radial-gradient(circle_at_top,rgba(210,180,255,0.32)_0%,rgba(176,130,238,0.15)_45%,rgba(255,255,255,0)_100%)]'
              }`}
            />
            <h3 className="text-2xl font-semibold">{title}</h3>
            <p className={`${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>{description}</p>
            <Link
              href="/docs"
              className={`mt-auto inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-300 ${
                isDark ? 'text-[#C4B5FD] group-hover:text-white' : 'text-[#6F45A6] group-hover:text-[#4F2A84]'
              }`}
            >
              {ctaLabel}
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

