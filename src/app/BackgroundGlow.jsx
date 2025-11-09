export default function BackgroundGlow({ theme }) {
  const isDark = theme === 'dark';

  return (
    <>
      <div
        className={`pointer-events-none absolute inset-0 -z-20 transition-colors duration-500 ${
          isDark ? 'bg-[#07010F]' : 'bg-[#FDFBFF]'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 top-[-25%] -z-10 h-[600px] opacity-80 transition-all duration-500 ${
          isDark
            ? 'bg-[radial-gradient(circle_at_top,#7F3AED_0%,#1B0B2A_45%,rgba(7,1,15,0)_70%)]'
            : 'bg-[radial-gradient(circle_at_top,#E9D5FF_0%,#F3ECFF_45%,rgba(253,251,255,0)_75%)]'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 top-40 -z-10 h-[500px] blur-3xl opacity-45 transition-all duration-500 ${
          isDark
            ? 'bg-[radial-gradient(circle_at_center,#6D28D9_0%,rgba(7,1,15,0)_60%)]'
            : 'bg-[radial-gradient(circle_at_center,#D8B4FE_0%,rgba(247,245,255,0)_65%)]'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-1/2 top-[35%] -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-3xl opacity-45 transition-all duration-500 ${
          isDark
            ? 'bg-[radial-gradient(circle,#A855F7_0%,rgba(168,85,247,0)_70%)]'
            : 'bg-[radial-gradient(circle,#C084FC_0%,rgba(224,195,252,0)_70%)]'
        }`}
      />
    </>
  );
}

