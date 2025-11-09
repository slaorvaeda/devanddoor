import Link from 'next/link';

export default function FeatureHero({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="relative w-full overflow-hidden rounded-[32px] border p-12 text-center shadow-[0_40px_110px_rgba(21,6,45,0.55)] transition-colors duration-500 md:p-16" id="hero" data-aos="fade-up" data-aos-delay="160">
      <div
        className={`pointer-events-none absolute inset-0 -z-10 transition-colors duration-500 ${
          isDark
            ? 'bg-[radial-gradient(circle_at_top,#22103A_0%,#0C0216_60%,rgba(7,1,15,0.9)_100%)]'
            : 'bg-[radial-gradient(circle_at_top,#FFFFFF_0%,#F4EEFF_55%,rgba(249,245,255,0.95)_100%)]'
        }`}
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.3em] transition-colors duration-500 ${
            isDark
              ? 'border-white/10 bg-white/10 text-[#C4B5FD]'
              : 'border-purple-200 bg-white text-[#6F45A6] shadow-[0_15px_40px_rgba(190,156,238,0.3)]'
          }`}
        >
          Feature Suite
        </span>
        <h1
          className={`text-5xl font-semibold leading-tight transition-colors duration-500 md:text-[68px] ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Build a private, trusted layer on top of any website.
        </h1>
        <p
          className={`max-w-3xl text-base leading-relaxed transition-colors duration-500 md:text-lg ${
            isDark ? 'text-white/70' : 'text-[#5B3F8A]'
          }`}
        >
          Cogito Layer transforms static pages into living spaces for proof, discussion, and monetization. Explore the toolkit designed to keep your community engaged and secure.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/"
            className={`rounded-full px-8 py-3 text-sm font-semibold shadow-[0_18px_45px_rgba(168,85,247,0.55)] transition duration-300 hover:shadow-[0_20px_55px_rgba(168,85,247,0.75)] ${
              isDark
                ? 'bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED] text-white'
                : 'bg-gradient-to-r from-[#F4ECFF] via-[#E0C3FC] to-[#C084FC] text-[#36125D]'
            }`}
          >
            Back to overview
          </Link>
          <Link
            href="#highlight"
            className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition duration-300 ${
              isDark
                ? 'border-white/15 text-white/70 hover:border-white/35 hover:text-white'
                : 'border-purple-200 text-[#5C2D92] hover:border-purple-300 hover:text-[#37125D]'
            }`}
          >
            Explore features
            <span className={isDark ? 'text-white/40' : 'text-[#8F6BC5]'}>↓</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
