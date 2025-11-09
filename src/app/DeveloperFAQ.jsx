import { developerFaqs } from './data';

export default function DeveloperFAQ({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="w-full" id="developer-faq" data-aos="fade-up" data-aos-delay="280">
      <div className="flex flex-col gap-6 text-center">
        <p
          className={`text-xs uppercase tracking-[0.32em] transition-colors duration-500 ${
            isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
          }`}
        >
          Developer FAQ
        </p>
        <h2
          className={`text-4xl font-semibold transition-colors duration-500 ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Ship faster with answers from the team.
        </h2>
        <p
          className={`mx-auto max-w-2xl text-base transition-colors duration-500 ${
            isDark ? 'text-white/65' : 'text-[#5B3F8A]'
          }`}
        >
          Everything from authentication patterns to deployment options—here when you need them.
        </p>
      </div>

      <div className="relative mt-12 grid gap-6 md:grid-cols-2" data-aos="fade-up" data-aos-delay="320">
        <div
          className={`pointer-events-none absolute inset-0 -z-10 rounded-[36px] border transition-colors duration-500 ${
            isDark ? 'border-white/5' : 'border-purple-100'
          }`}
        />
        {developerFaqs.map(({ question, answer }) => (
          <article
            key={question}
            className={`group relative rounded-3xl border p-6 transition-all duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 text-white shadow-[0_25px_70px_rgba(20,8,42,0.45)] hover:border-white/20 hover:bg-white/10'
                : 'border-purple-100 bg-white text-[#1C0F2F] shadow-[0_25px_70px_rgba(185,154,233,0.25)] hover:border-purple-200 hover:bg-[#F8F4FF]'
            }`}
          >
            <h3 className="text-lg font-semibold">{question}</h3>
            <p className={`${isDark ? 'text-white/70' : 'text-[#5B3F8A]'} transition-colors duration-500`}>{answer}</p>
            <div
              className={`mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] ${
                isDark ? 'text-white/40 group-hover:text-[#C4B5FD]' : 'text-[#8F6BC5] group-hover:text-[#5C2D92]'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Ask support
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

