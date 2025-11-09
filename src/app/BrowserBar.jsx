export default function BrowserBar({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      className={`flex w-full flex-col items-center gap-6 rounded-3xl border p-10 text-center backdrop-blur-3xl transition-colors duration-500 ${
        isDark
          ? 'border-white/5 bg-gray-800/20 text-white/70 shadow-[0_30px_80px_rgba(17,8,34,0.55)]'
          : 'border-purple-100 bg-gray-100/40 text-[#5B3F8A] shadow-[0_25px_70px_rgba(183,154,233,0.35)]'
      }`}
      data-aos="fade-up"
      data-aos-delay="180"
    >
      <h2
        className={`text-2xl font-semibold transition-colors duration-500 md:text-3xl ${
          isDark ? 'text-white' : 'text-[#1C0F2F]'
        }`}
      >
        Go to the back of any website:
      </h2>
      <div className="flex w-full flex-col items-center gap-4 md:flex-row md:justify-center">
        <div
          className={`flex w-full max-w-xl items-center gap-3 rounded-full border px-6 py-3 transition-colors duration-500 ${
            isDark
              ? 'border-white/10 bg-white/10 text-white/80'
              : 'border-purple-100 bg-white text-[#4B2A74] shadow-[0_12px_40px_rgba(186,156,236,0.25)]'
          }`}
        >
          <span className={isDark ? 'text-white/40' : 'text-[#8F6BC5]'}>https://</span>
          <span className={isDark ? 'text-white/80' : 'text-[#36125D]'}>enterlayer.com/@yourname</span>
        </div>
        <button
          type="button"
          className={`rounded-full px-6 py-3 text-sm font-semibold shadow-[0_0_25px_rgba(168,85,247,0.45)] transition duration-300 hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] ${
            isDark
              ? 'bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED] text-white'
              : 'bg-gradient-to-r from-[#F4ECFF] via-[#E0C3FC] to-[#C084FC] text-[#37125D]'
          }`}
        >
          Go
        </button>
      </div>
      <p className={isDark ? 'text-sm text-white/50' : 'text-sm text-[#7A56AF]'}>
        Or type this in your browser to unlock the hidden layer.
      </p>
    </section>
  );
}

