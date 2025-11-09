import Image from 'next/image';
import { useMemo, useState } from 'react';
import { featureDetails } from './data';

export default function FeatureInteractiveShowcase({ theme }) {
  const isDark = theme === 'dark';
  const [queue, setQueue] = useState(featureDetails);

  const activeFeature = useMemo(() => queue[0], [queue]);

  const rotateQueue = () => {
    setQueue((prev) => {
      if (prev.length <= 1) return prev;
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const bringToFront = (id) => {
    setQueue((prev) => {
      const index = prev.findIndex((feature) => feature.id === id);
      if (index <= 0) return prev;
      const selected = prev[index];
      const remaining = [...prev.slice(0, index), ...prev.slice(index + 1)];
      return [selected, ...remaining];
    });
  };

  return (
    <section className="w-full" data-aos="fade-up" data-aos-delay="180">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="flex flex-col gap-8" data-aos="fade-right" data-aos-delay="200">
          <div className="space-y-4" data-aos="fade-up" data-aos-delay="220">
            <p
              className={`text-xs uppercase tracking-[0.3em] transition-colors duration-500 ${
                isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
              }`}
            >
              Feature modules
            </p>
            <h2
              className={`text-4xl font-semibold transition-colors duration-500 ${
                isDark ? 'text-white' : 'text-[#1C0F2F]'
              }`}
            >
              Shuffle the stack, surface the perfect module.
            </h2>
            <p
              className={`text-base transition-colors duration-500 ${
                isDark ? 'text-white/65' : 'text-[#5B3F8A]'
              }`}
            >
              Swipe (drag horizontally), click, or tap the cards to bring them to the front. Use “Next” to cycle through—every module slots to the back like a queue.
            </p>
          </div>

          <div className="space-y-4" data-aos="fade-up" data-aos-delay="260">
            <div className="relative h-[340px] w-full max-w-sm">
              {queue.slice(0, 5).map((feature, index) => {
                const depth = index;
                const isActive = index === 0;
                const translateX = depth * 18;
                const translateY = depth * 22;
                const scale = 1 - depth * 0.05;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => bringToFront(feature.id)}
                    className={`absolute inset-0 flex flex-col justify-between rounded-2xl border px-5 py-6 text-left transition-all duration-500 focus:outline-none ${
                      isActive
                        ? isDark
                          ? 'border-white/35 bg-white/15 text-white shadow-[0_15px_55px_rgba(168,85,247,0.5)]'
                          : 'border-purple-200 bg-white text-[#1C0F2F] shadow-[0_18px_55px_rgba(189,156,236,0.4)]'
                        : isDark
                        ? 'border-white/15 bg-white/5 text-white/60 hover:border-white/25 hover:text-white'
                        : 'border-purple-100 bg-white/80 text-[#6F45A6] hover:border-purple-200 hover:text-[#2D1B46]'
                    }`}
                    style={{
                      transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`,
                      zIndex: 50 - depth,
                    }}
                    draggable
                    onDragEnd={rotateQueue}
                  >
                    <div className="space-y-2">
                      <span className="text-xs uppercase tracking-[0.26em]">Module</span>
                      <h3 className="text-lg font-semibold">{feature.label}</h3>
                    </div>
                    <div className={`relative h-28 w-full overflow-hidden rounded-xl border ${isDark ? 'border-white/10' : 'border-purple-100 shadow-[0_8px_25px_rgba(189,156,236,0.25)]'}`}>
                      <Image
                        src={feature.image ?? '/feature-placeholder.png'}
                        alt={feature.label}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="text-xs opacity-70">Tap or drag forward to inspect</p>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className={isDark ? 'text-white/50' : 'text-[#7A56AF]'}>
                Queue updates in real time—just like your workflow.
              </span>
              <button
                type="button"
                onClick={rotateQueue}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] transition ${
                  isDark
                    ? 'border-white/20 text-white/70 hover:border-white/35 hover:text-white'
                    : 'border-purple-200 text-[#5C2D92] hover:border-purple-300 hover:text-[#35135B]'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        <div
          className={`relative flex h-[80vh] flex-col overflow-hidden rounded-3xl border p-10 transition-colors duration-500 ${
            isDark
              ? 'border-white/10 bg-gradient-to-br from-[#1F163A] via-[#291345] to-[#0B0316] text-white shadow-[0_40px_110px_rgba(21,6,45,0.55)]'
              : 'border-purple-100 bg-gradient-to-br from-[#F7F1FF] via-[#ECDCFF] to-[#D9C6FF] text-[#1C0F2F] shadow-[0_40px_110px_rgba(185,154,233,0.35)]'
          }`}
          data-aos="fade-left"
          data-aos-delay="220"
        >
          <div
            className={`pointer-events-none absolute -top-14 right-6 h-40 w-40 rounded-full blur-[110px] transition-colors duration-500 ${
              isDark
                ? 'bg-[radial-gradient(circle,rgba(192,132,252,0.6)_0%,rgba(17,6,35,0)_70%)]'
                : 'bg-[radial-gradient(circle,rgba(224,195,252,0.7)_0%,rgba(250,245,255,0)_80%)]'
            }`}
          />
          <div
            className={`pointer-events-none absolute -bottom-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full blur-[140px] transition-colors duration-500 ${
              isDark
                ? 'bg-[radial-gradient(circle,rgba(147,51,234,0.55)_0%,rgba(20,6,45,0)_75%)]'
                : 'bg-[radial-gradient(circle,rgba(208,181,255,0.6)_0%,rgba(240,230,255,0)_80%)]'
            }`}
          />

          <div className="relative flex h-full flex-col gap-6">
            <span
              className={`inline-flex items-center rounded-full border px-4 py-1 text-[11px] uppercase tracking-[0.28em] transition-colors duration-500 ${
                isDark ? 'border-white/20 text-white/70' : 'border-purple-200 text-[#6F45A6]'
              }`}
            >
              {activeFeature?.label}
            </span>
            <div className="space-y-4">
              <h3 className="text-3xl font-semibold leading-tight">{activeFeature?.headline}</h3>
              <p className={`text-base ${isDark ? 'text-white/75' : 'text-[#4B2A74]'}`}>
                {activeFeature?.description}
              </p>
            </div>
            <div className={`relative h-64 w-full overflow-hidden rounded-2xl border ${isDark ? 'border-white/10' : 'border-purple-100 shadow-[0_20px_55px_rgba(189,156,236,0.3)]'}`}>
              <Image
                src={activeFeature?.image ?? '/feature-placeholder.png'}
                alt={activeFeature?.label ?? 'Feature visual'}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <ul className="grid gap-3 text-sm">
              {activeFeature?.bullets?.map((bullet) => (
                <li
                  key={bullet}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors duration-500 ${
                    isDark
                      ? 'border-white/15 bg-white/5 text-white/80'
                      : 'border-purple-200 bg-white text-[#5C2D92] shadow-[0_12px_35px_rgba(187,156,236,0.25)]'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-[#C084FC]' : 'bg-[#A855F7]'}`} />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
