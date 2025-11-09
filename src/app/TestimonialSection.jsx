import Image from 'next/image';

export default function TestimonialSection({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section
      className={`w-full rounded-3xl border px-10 py-12 shadow-[0_30px_80px_rgba(28,10,60,0.4)] transition-colors duration-500 ${
        isDark
          ? 'border-white/10 bg-white/5 text-white'
          : 'border-purple-100 bg-white/90 text-[#1C0F2F] shadow-[0_30px_80px_rgba(187,156,236,0.3)]'
      }`}
      data-aos="fade-up"
      data-aos-delay="200"
    >
      <div className="grid gap-8 md:grid-cols-[0.6fr_1.4fr] md:items-center">
        <div
          className={`mx-auto h-32 w-32 overflow-hidden rounded-full border transition-colors duration-500 ${
            isDark ? 'border-white/20 bg-white/10' : 'border-purple-100 bg-white'
          }`}
          data-aos="zoom-in"
          data-aos-delay="240"
        >
          <Image
            src="/file.svg"
            alt="Talia Taylor"
            width={128}
            height={128}
            className={`h-full w-full object-cover p-6 ${isDark ? '' : 'invert-0'}`}
          />
        </div>
        <div>
          <p
            className={`uppercase tracking-[0.3em] text-xs transition-colors duration-500 ${
              isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
            }`}
          >
            Loved by early adopters.
          </p>
          <p
            className={`mt-6 text-lg leading-relaxed transition-colors duration-500 ${
              isDark ? 'text-white/80' : 'text-[#5B3F8A]'
            }`}
          >
            “Company has given me a whole new channel to engage with my audience without the noise and spam. It’s like my own private layer on top of the web.”
          </p>
          <p
            className={`mt-6 text-sm font-semibold transition-colors duration-500 ${
              isDark ? 'text-white' : 'text-[#2D1B46]'
            }`}
          >
            Talia Taylor
          </p>
        </div>
      </div>
    </section>
  );
}

