export default function FinalCTASection({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      id="expose"
      className={`w-full rounded-3xl border p-12 text-center shadow-[0_40px_90px_rgba(34,11,73,0.55)] transition-colors duration-500 ${
        isDark
          ? 'border-white/10 bg-gradient-to-b from-[#231642] via-[#1A0F33] to-[#0B0316] text-white'
          : 'border-purple-100 bg-gradient-to-b from-[#F8F4FF] via-[#F1E9FF] to-[#E6D8FF] text-[#1C0F2F] shadow-[0_40px_90px_rgba(192,160,245,0.35)]'
      }`}
      data-aos="fade-up"
      data-aos-delay="180"
    >
      <h2 className="text-3xl font-semibold md:text-4xl">Expose websites now</h2>
      <p className={`mt-4 text-sm transition-colors duration-500 ${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>
        Expose — See the real story behind the site.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 md:flex-row">
        <div
          className={`flex w-full max-w-lg items-center gap-3 rounded-full border px-6 py-3 text-left text-sm transition-colors duration-500 ${
            isDark
              ? 'border-white/10 bg-white/10 text-white/60'
              : 'border-purple-200 bg-white text-[#5C2D92] shadow-[0_12px_40px_rgba(190,156,238,0.25)]'
          }`}
        >
          Enter URL
        </div>
        <button
          type="button"
          className={`rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ${
            isDark
              ? 'bg-white text-black hover:bg-white/90'
              : 'bg-gradient-to-r from-[#E0C3FC] via-[#D6BBFB] to-[#C084FC] text-[#35135B] hover:opacity-90'
          }`}
        >
          Expose
        </button>
      </div>
    </section>
  );
}

