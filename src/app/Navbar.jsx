import Link from 'next/link';
import { navLinks } from './data';

export default function Navbar({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <header className="w-full">
      <div
        className={`mx-auto flex w-full max-w-[1180px] items-center justify-between rounded-full border px-6 py-4 transition-colors duration-500 backdrop-blur-[18px] ${
          isDark
            ? 'border-white/5 bg-white/5 text-white shadow-[0_25px_60px_rgba(17,6,35,0.45)]'
            : 'border-purple-100/70 bg-white/80 text-[#1C0F2F] shadow-[0_18px_50px_rgba(143,113,194,0.25)]'
        }`}
        data-aos="fade-down"
        data-aos-delay="100"
      >
        <Link
          href="#"
          className={`flex items-center gap-2 text-sm font-semibold ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold uppercase transition-colors duration-500 ${
              isDark
                ? 'bg-gradient-to-br from-[#A855F7] to-[#7C3AED] text-white'
                : 'bg-gradient-to-br from-[#E0C3FC] to-[#C084FC] text-[#3B1362]'
            }`}
          >
            CL
          </span>
          <span
            className={`tracking-[0.25em] transition-colors duration-500 ${
              isDark ? 'text-white/70' : 'text-[#6F45A6]'
            }`}
          >
            Cogito Layer
          </span>
        </Link>
        <nav
          className={`hidden items-center gap-6 text-sm font-medium transition-colors duration-500 lg:flex ${
            isDark ? 'text-white/65' : 'text-[#563080]'
          }`}
        >
          {navLinks.map(({ label, href }) => (
            <Link key={href} href={href} className="transition hover:text-inherit hover:opacity-100">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggle}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition-all duration-500 ${
              isDark
                ? 'border-white/15 text-white/70 hover:border-white/35 hover:text-white'
                : 'border-purple-200 text-[#5C2D92] hover:border-purple-300 hover:text-[#3B1362]'
            }`}
          >
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
          <Link
            href="#get-started"
            className={`rounded-full px-6 py-2 text-sm font-semibold shadow-[0_0_28px_rgba(148,51,234,0.35)] transition ${
              isDark
                ? 'bg-gradient-to-r from-[#A855F7] via-[#9333EA] to-[#7C3AED] text-white hover:shadow-[0_0_40px_rgba(148,51,234,0.5)]'
                : 'bg-gradient-to-r from-[#E0C3FC] via-[#C084FC] to-[#A855F7] text-[#36125C] hover:shadow-[0_0_35px_rgba(192,132,252,0.5)]'
            }`}
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

