const useCases = [
  {
    title: 'Creators & Thought Leaders',
    description:
      'Spin up a private commentary layer on top of your entire content archive. Drop premium threads, surface receipts, and invite verified supporters to shape the conversation.',
    metrics: ['+63% fan retention', '4x paid note conversion'],
  },
  {
    title: 'Product & Growth Teams',
    description:
      'Audit customer voice in real time. Capture feedback, validate claims with receipts, and close the loop faster with high-signal discussions anchored to each page.',
    metrics: ['-48% support load', '+27% credibility score'],
  },
  {
    title: 'Communities & DAOs',
    description:
      'Run governance, AMAs, and retros without leaving your docs. Every decision comes with verifiable context, so trust scales with your membership.',
    metrics: ['2.5x proposal engagement', 'Zero bot incidents'],
  },
];

export default function FeatureUseCases({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="w-full" data-aos="fade-up" data-aos-delay="220">
      <div className="flex flex-col gap-6 text-center" data-aos="fade-up" data-aos-delay="240">
        <p
          className={`text-xs uppercase tracking-[0.32em] transition-colors duration-500 ${
            isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
          }`}
        >
          Real scenarios
        </p>
        <h2
          className={`text-4xl font-semibold transition-colors duration-500 ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Designed for your team, ready for your audience.
        </h2>
        <p
          className={`mx-auto max-w-3xl text-base transition-colors duration-500 ${
            isDark ? 'text-white/65' : 'text-[#5B3F8A]'
          }`}
        >
          Whether you host community forums, run product launches, or lead private cohorts, Cogito Layer adapts to the way you already work.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3" data-aos="fade-up" data-aos-delay="280">
        {useCases.map((useCase) => (
          <article
            key={useCase.title}
            className={`flex h-full flex-col gap-6 rounded-3xl border p-6 transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 text-white shadow-[0_30px_80px_rgba(20,8,42,0.45)]'
                : 'border-purple-100 bg-white text-[#1C0F2F] shadow-[0_30px_80px_rgba(185,154,233,0.3)]'
            }`}
          >
            <h3 className="text-lg font-semibold">{useCase.title}</h3>
            <p className={`${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>
              {useCase.description}
            </p>
            <ul className="mt-auto space-y-2 text-sm">
              {useCase.metrics.map((metric) => (
                <li
                  key={metric}
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.25em] ${
                    isDark
                      ? 'border-white/15 text-white/60'
                      : 'border-purple-200 text-[#6F45A6]'
                  }`}
                >
                  {metric}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
