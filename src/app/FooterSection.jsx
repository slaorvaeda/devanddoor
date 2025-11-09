import { footerColumns } from './data';

export default function FooterSection({ theme }) {
  const isDark = theme === 'dark';

  return (
    <footer
      className={`w-full border-t pt-16 transition-colors duration-500 ${
        isDark ? 'border-white/10 text-white/60' : 'border-purple-100 text-[#6F45A6]'
      }`}
      data-aos="fade-up"
      data-aos-delay="220"
    >
      <div className="grid gap-12 md:grid-cols-[1.5fr_2fr]">
        <div>
          <div
            className={`flex items-center gap-2 text-sm font-semibold transition-colors duration-500 ${
              isDark ? 'text-white' : 'text-[#2D1B46]'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${isDark ? 'bg-[#8A6BFF]' : 'bg-[#A855F7]'}`}
            />
            LOGO
          </div>
          <div
            className={`mt-10 flex items-center gap-4 text-xl transition-colors duration-500 ${
              isDark ? 'text-white/40' : 'text-[#9B7AD0]'
            }`}
          >
            <span>✕</span>
            <span>◌</span>
            <span>◎</span>
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={column.title} className="space-y-4 text-sm">
              <p
                className={`font-semibold transition-colors duration-500 ${
                  isDark ? 'text-white' : 'text-[#2D1B46]'
                }`}
              >
                {column.title}
              </p>
              <ul
                className={`space-y-2 transition-colors duration-500 ${
                  isDark ? 'text-white/60' : 'text-[#6F45A6]'
                }`}
              >
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p
        className={`mt-16 text-xs transition-colors duration-500 ${
          isDark ? 'text-white/30' : 'text-[#9B7AD0]'
        }`}
      >
        © {new Date().getFullYear()} Cogito Layer. All rights reserved.
      </p>
    </footer>
  );
}

