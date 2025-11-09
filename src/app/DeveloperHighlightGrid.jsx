import { developerHighlights } from './data';

export default function DeveloperHighlightGrid({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="w-full" id="capabilities" data-aos="fade-up" data-aos-delay="200">
      <div className="flex flex-col gap-6 text-center">
        <p
          className={`text-xs uppercase tracking-[0.32em] transition-colors duration-500 ${
            isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
          }`}
        >
          Capabilities
        </p>
        <h2
          className={`text-4xl font-semibold transition-colors duration-500 ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Everything you need to power trusted feedback loops.
        </h2>
        <p
          className={`mx-auto max-w-2xl text-base transition-colors duration-500 ${
            isDark ? 'text-white/65' : 'text-[#5B3F8A]'
          }`}
        >
          Use REST, GraphQL, or streaming APIs to ingest, verify, and distribute human-proofed insights anywhere in your
          product with minimal overhead.
        </p>
      </div>

      <div className="relative mt-12 grid gap-6 lg:grid-cols-3" data-aos="fade-up" data-aos-delay="240">
        <div
          className={`pointer-events-none absolute inset-0 -z-10 rounded-[36px] border transition-colors duration-500 ${
            isDark ? 'border-white/5' : 'border-purple-100'
          }`}
        />
        {developerHighlights.map(({ eyebrow, title, description, bullets }) => (
          <article
            key={title}
            className={`group relative flex h-full flex-col gap-4 rounded-3xl border p-8 transition-all duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 text-white shadow-[0_35px_90px_rgba(18,6,38,0.5)] hover:border-white/25 hover:shadow-[0_45px_120px_rgba(27,10,52,0.6)]'
                : 'border-purple-100 bg-white text-[#1C0F2F] shadow-[0_30px_90px_rgba(186,156,233,0.25)] hover:border-purple-200 hover:shadow-[0_45px_120px_rgba(186,156,233,0.3)]'
            }`}
          >
            <div
              className={`pointer-events-none absolute -inset-px rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                isDark
                  ? 'bg-[radial-gradient(circle_at_top,rgba(160,120,255,0.28)_0%,rgba(100,60,220,0.12)_45%,rgba(20,5,48,0)_100%)]'
                  : 'bg-[radial-gradient(circle_at_top,rgba(196,160,255,0.32)_0%,rgba(175,148,235,0.16)_45%,rgba(250,240,255,0)_100%)]'
              }`}
            />
            <span
              className={`text-[11px] uppercase tracking-[0.3em] ${
                isDark ? 'text-[#C4B5FD]/80' : 'text-[#8F6BC5]'
              }`}
            >
              {eyebrow}
            </span>
            <h3 className="text-2xl font-semibold">{title}</h3>
            <p className={`${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>{description}</p>
            <ul className="mt-2 space-y-2 text-left text-sm">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span
                    className={`mt-[6px] h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                      isDark ? 'bg-[#C4B5FD] group-hover:bg-[#F472B6]' : 'bg-[#8F6BC5] group-hover:bg-[#A855F7]'
                    }`}
                  />
                  <span className={`${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

