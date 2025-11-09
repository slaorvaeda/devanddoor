import Link from 'next/link';

export default function HeroSection({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      className="flex w-full flex-col items-center gap-12 text-center"
      data-aos="fade-up"
      data-aos-delay="150"
    >
      <div
        className={`inline-flex items-center gap-3 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] shadow-[0_10px_30px_rgba(124,58,237,0.35)] transition-colors duration-500 ${
          isDark
            ? 'border-white/15 bg-white/10 text-[#C4B5FD]'
            : 'border-purple-200 bg-white/80 text-[#7C3AED]'
        }`}
        data-aos="zoom-in"
        data-aos-delay="200"
      >
        <span className={`h-2 w-2 rounded-full ${isDark ? 'bg-[#8A6BFF]' : 'bg-[#A855F7]'}`} />
        Creator Monetization
      </div>
      <h1
        className={`max-w-4xl text-5xl font-semibold leading-[1.05] transition-colors duration-500 md:text-[64px] ${
          isDark ? 'text-white' : 'text-[#1C0F2F]'
        }`}
        data-aos="fade-up"
        data-aos-delay="250"
      >
        Engage with the web like never before.
      </h1>
      <p
        className={`max-w-3xl text-base leading-relaxed transition-colors duration-500 md:text-lg ${
          isDark ? 'text-white/70' : 'text-[#5B3F8A]'
        }`}
      >
        Turn any website into an interactive space for reviews, discussions, and monetization — powered by verified credibility and built for privacy.
      </p>
      <div className="flex flex-col items-center gap-4 sm:flex-row" data-aos="fade-up" data-aos-delay="300">
        <Link
          href="#expose"
          className={`rounded-full px-8 py-3 text-sm font-semibold shadow-[0_18px_45px_rgba(168,85,247,0.55)] transition duration-300 hover:shadow-[0_20px_55px_rgba(168,85,247,0.75)] ${
            isDark
              ? 'bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED] text-white'
              : 'bg-gradient-to-r from-[#F2E7FF] via-[#E0C3FC] to-[#C084FC] text-[#37125D]'
          }`}
        >
          Expose Now
        </Link>
        <Link
          href="#pricing"
          className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition duration-300 ${
            isDark
              ? 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'
              : 'border-purple-200 text-[#5C2D92] hover:border-purple-300 hover:text-[#37125D]'
          }`}
        >
          Watch demo
          <span className={isDark ? 'text-white/40' : 'text-[#6F45A6]'}>→</span>
        </Link>
      </div>
      <div
        className="relative mt-10 flex w-full max-w-4xl items-center justify-center"
        data-aos="fade-up"
        data-aos-delay="350"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
          <div
            className={`h-80 w-80 rounded-full blur-[110px] opacity-95 transition-colors duration-500 ${
              isDark
                ? 'bg-[radial-gradient(circle,#C084FC_0%,rgba(20,12,41,0)_80%)]'
                : 'bg-[radial-gradient(circle,#EAD7FF_0%,rgba(247,241,255,0)_80%)]'
            }`}
          />
          <div
            className={`absolute h-[420px] w-[420px] rounded-full blur-[140px] opacity-75 transition-colors duration-500 ${
              isDark
                ? 'bg-[radial-gradient(circle,#A855F7_0%,rgba(12,4,24,0)_85%)]'
                : 'bg-[radial-gradient(circle,#D8B4FE_0%,rgba(232,218,255,0)_85%)]'
            }`}
          />
          <div
            className={`absolute h-[520px] w-[520px] rounded-full blur-[160px] opacity-60 transition-colors duration-500 ${
              isDark
                ? 'bg-[radial-gradient(circle,#7C3AED_0%,rgba(10,2,20,0)_90%)]'
                : 'bg-[radial-gradient(circle,#C084FC_0%,rgba(220,198,252,0)_90%)]'
            }`}
          />
        </div>
        <div
          className={`flex w-full flex-col items-center gap-4 rounded-[26px] border px-8 py-6 text-left shadow-[0_25px_70px_rgba(22,10,45,0.45)] backdrop-blur-[18px] transition-colors duration-500 md:flex-row md:items-center md:gap-8 ${
            isDark
              ? 'border-white/10 bg-white/5 text-white/80'
              : 'border-purple-100 bg-white/90 text-[#503175] shadow-[0_25px_70px_rgba(173,138,219,0.35)]'
          }`}
        >
          <div
            className={`flex flex-col gap-1 text-xs uppercase tracking-[0.3em] transition-colors duration-500 ${
              isDark ? 'text-white/40' : 'text-[#8F6BC5]'
            }`}
          >
            <span>Trusted by early adopters</span>
            <span className={`h-px w-full ${isDark ? 'bg-white/10' : 'bg-purple-200'}`} />
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <p
              className={`text-sm leading-relaxed transition-colors duration-500 ${
                isDark ? 'text-white/70' : 'text-[#5B3F8A]'
              }`}
            >
              “This layer gives me a private backchannel with my audience above any site. I can surface receipts, answer questions, and moderate bots in real time.”
            </p>
            <div
              className={`flex items-center gap-3 text-sm transition-colors duration-500 ${
                isDark ? 'text-white/60' : 'text-[#7A56AF]'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isDark ? 'bg-[#8B5CF6]' : 'bg-[#A855F7]'}`} />
              Talia Taylor — Creator & Moderator
            </div>
          </div>
          <Link
            href="#tabbed"
            className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] transition duration-300 ${
              isDark
                ? 'border-white/15 bg-white/5 text-white/70 hover:border-white/35 hover:text-white'
                : 'border-purple-200 bg-white text-[#5C2D92] hover:border-purple-300 hover:text-[#3B1362]'
            }`}
          >
            Explore Layer
          </Link>
        </div>
      </div>
    </section>
  );
}

