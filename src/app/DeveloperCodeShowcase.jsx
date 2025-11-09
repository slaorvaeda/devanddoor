import { useEffect, useMemo, useState } from 'react';
import { developerCodeExamples } from './data';

const gradientByTheme = {
  dark: 'from-[#A855F7]/30 via-[#7C3AED]/10 to-transparent',
  light: 'from-[#D9C3FF]/50 via-[#F4ECFF]/40 to-transparent',
};

export default function DeveloperCodeShowcase({ theme }) {
  const [activeLanguage, setActiveLanguage] = useState(developerCodeExamples[0].language);
  const isDark = theme === 'dark';

  const activeExample = useMemo(
    () => developerCodeExamples.find((example) => example.language === activeLanguage),
    [activeLanguage],
  );

  const codeSegments = useMemo(() => {
    if (!activeExample) {
      return { staticSegment: '', animatedSegment: '' };
    }
    const midpoint = Math.floor(activeExample.code.length * 0.45);
    return {
      staticSegment: activeExample.code.slice(0, midpoint),
      animatedSegment: activeExample.code.slice(midpoint),
    };
  }, [activeExample]);

  const [typedLength, setTypedLength] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!codeSegments.animatedSegment) {
      setTypedLength(0);
      setIsTyping(false);
      return undefined;
    }

    setTypedLength(0);
    setIsTyping(true);

    const interval = window.setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= codeSegments.animatedSegment.length) {
          window.clearInterval(interval);
          setIsTyping(false);
          return codeSegments.animatedSegment.length;
        }
        return prev + 1;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [codeSegments.animatedSegment]);

  return (
    <section className="w-full" id="code-showcase" data-aos="fade-up" data-aos-delay="260">
      <div
        className={`relative overflow-hidden rounded-[32px] border transition-colors duration-500 ${
          isDark
            ? 'border-white/10 bg-[linear-gradient(145deg,rgba(9,1,21,0.92)_0%,rgba(20,4,40,0.75)_60%,rgba(6,0,15,0.95)_100%)] text-white'
            : 'border-purple-100 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(240,230,255,0.82)_65%,rgba(250,246,255,0.96)_100%)] text-[#1C0F2F]'
        }`}
      >
        <div className={`absolute inset-0 pointer-events-none`}>
          <div
            className={`absolute -top-32 right-10 h-72 w-72 rounded-full bg-gradient-to-br ${gradientByTheme[theme]} blur-[120px]`}
          />
          <div
            className={`absolute bottom-0 left-1/2 h-96 w-[60%] -translate-x-1/2 bg-[radial-gradient(circle,#8B5CF6_0%,rgba(139,92,246,0)_70%)] opacity-[0.18]`}
          />
          <div
            className={`absolute -left-24 top-1/3 h-56 w-56 rotate-12 bg-gradient-to-br ${gradientByTheme[theme]} blur-[100px]`}
          />
        </div>

        <div className="relative flex flex-col gap-10 p-10 md:p-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p
                className={`text-xs uppercase tracking-[0.32em] transition-colors duration-500 ${
                  isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
                }`}
              >
                Code canvas
              </p>
              <h2 className="text-4xl font-semibold md:text-[44px]">See how fast you can wire the trust layer.</h2>
              <p className={`mt-4 text-base ${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>
                Toggle between runtimes and drop the snippets into your favourite framework. Each example includes verified
                webhooks, streaming events, and production best practices.
              </p>
            </div>

            <div
              className={`flex flex-wrap items-center gap-3 rounded-full border px-3 py-2 transition-colors duration-500 ${
                isDark ? 'border-white/10 bg-white/5' : 'border-purple-100 bg-white shadow-[0_18px_45px_rgba(186,156,233,0.25)]'
              }`}
            >
              {developerCodeExamples.map(({ language, label }) => {
                const isActive = language === activeLanguage;
                return (
                  <button
                    key={language}
                    type="button"
                    onClick={() => setActiveLanguage(language)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition-all duration-300 ${
                      isActive
                        ? isDark
                          ? 'bg-white/15 text-white shadow-[0_12px_30px_rgba(120,69,211,0.45)]'
                          : 'bg-[#E8DAFB] text-[#4F2A84] shadow-[0_12px_30px_rgba(186,156,233,0.35)]'
                        : isDark
                          ? 'text-white/55 hover:text-white'
                          : 'text-[#5C2D92] hover:text-[#37125D]'
                    }`}
                  >
                    <span className="block text-[11px] tracking-[0.24em]">{language}</span>
                    <span className="text-[10px] tracking-[0.2em] opacity-60">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeExample && (
            <div
              className={`relative overflow-hidden rounded-[26px] border transition-colors duration-500 ${
                isDark
                  ? 'border-white/10 bg-black/40 shadow-[0_35px_110px_rgba(34,14,64,0.65)]'
                  : 'border-purple-100 bg-white shadow-[0_35px_110px_rgba(186,156,233,0.35)]'
              }`}
            >
              <div className="relative flex min-h-[320px] max-h-[80vh] flex-col gap-4 p-6 md:min-h-[380px] md:flex-row md:gap-0">
                <div
                  className={`flex items-start gap-2 pb-4 md:w-40 md:flex-col md:border-r md:pb-0 md:pr-6 ${
                    isDark ? 'md:border-white/10' : 'md:border-purple-100'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.3em] ${
                      isDark ? 'bg-white/10 text-[#C4B5FD]' : 'bg-[#EEE0FF] text-[#5B2E92]'
                    }`}
                  >
                    {activeExample.language}
                  </span>
                  <p className={`text-xs ${isDark ? 'text-white/60' : 'text-[#5B3F8A]'}`}>{activeExample.label}</p>
                </div>
                <div className="relative flex-1 min-h-[70vh] max-h-[80vh]">
                  <div
                    className={`pointer-events-none absolute inset-4 rounded-3xl border transition-opacity duration-500 ${
                      isDark ? 'border-white/5' : 'border-purple-100/70'
                    }`}
                  />
                  <pre
                    className={`relative h-full min-h-[70vh] max-h-[70vh] overflow-auto rounded-2xl p-6 font-mono text-[13px] leading-relaxed md:min-h-[260px] md:text-[14px] ${
                      isDark ? 'bg-black/30 text-[#E6D9FF]' : 'bg-[#F7F2FF] text-[#3C1F63]'
                    }`}
                  >
                    <code className="whitespace-pre-wrap">
                      <span>{codeSegments.staticSegment}</span>
                      <span className="animate-[fadeIn_0.3s_ease-out]">
                        {codeSegments.animatedSegment.slice(0, typedLength)}
                      </span>
                      {isTyping ? (
                        <span
                          className={`ml-1 inline-block h-4 w-[6px] align-middle ${
                            isDark ? 'bg-[#C4B5FD]' : 'bg-[#5B3F8A]'
                          } animate-pulse`}
                        />
                      ) : null}
                    </code>
                  </pre>
                </div>
              </div>
              <div
                className={`flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 text-xs uppercase tracking-[0.24em] ${
                  isDark ? 'border-white/10 text-white/50' : 'border-purple-100 text-[#5C2D92]'
                }`}
              >
                <span>Zero-trust ready</span>
                <span>Edge deployable</span>
                <span>Observability hooks</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

