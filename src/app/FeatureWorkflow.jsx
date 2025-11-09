const steps = [
  {
    title: 'Verify & claim your domain',
    description:
      'Connect DNS or drop a short script to prove ownership. Our verifier keeps your public identity pseudonymous while giving you a verified badge inside the layer.',
  },
  {
    title: 'Launch private & public layers',
    description:
      'Spin up public threads for visitors, members-only rooms for premium supporters, and backstage channels for your core team—all moderated by AI-backed guardrails.',
  },
  {
    title: 'Monetize & measure credibility',
    description:
      'Offer paid notes, drop-tips, host office hours, and export proof reports. Our scoring engine tracks reputation across every page you anchor.',
  },
];

export default function FeatureWorkflow({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="w-full" data-aos="fade-up" data-aos-delay="200">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6" data-aos="fade-right" data-aos-delay="220">
          <p
            className={`text-xs uppercase tracking-[0.3em] transition-colors duration-500 ${
              isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
            }`}
          >
            How it works
          </p>
          <h2
            className={`text-4xl font-semibold transition-colors duration-500 ${
              isDark ? 'text-white' : 'text-[#1C0F2F]'
            }`}
          >
            Verified workflows that plug straight into your stack.
          </h2>
          <p
            className={`text-base transition-colors duration-500 ${
              isDark ? 'text-white/65' : 'text-[#5B3F8A]'
            }`}
          >
            In a few clicks you can turn any static page into an interactive, high-trust channel. Integrate with your existing tools or run Cogito Layer as your standalone backchannel.
          </p>

          <div className="mt-8 space-y-6" data-aos="fade-up" data-aos-delay="260">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-500 ${
                    isDark
                      ? 'bg-white/10 text-white'
                      : 'bg-purple-100 text-[#5C2D92] shadow-[0_12px_35px_rgba(187,156,236,0.35)]'
                  }`}
                >
                  {index + 1}
                </span>
                <div className="space-y-2">
                  <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-[#2D1B46]'}`}>{step.title}</h3>
                  <p className={`${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          className={`relative overflow-hidden rounded-3xl border p-8 transition-colors duration-500 ${
            isDark
              ? 'border-white/10 bg-gradient-to-br from-[#201034] via-[#120624] to-[#07010F] text-white shadow-[0_40px_110px_rgba(21,6,45,0.5)]'
              : 'border-purple-100 bg-gradient-to-br from-[#F8F1FF] via-[#EFE3FF] to-[#E0CBFF] text-[#2D1B46] shadow-[0_40px_110px_rgba(185,154,233,0.35)]'
          }`}
          data-aos="fade-left"
          data-aos-delay="240"
        >
          <div
            className={`pointer-events-none absolute -top-16 right-6 h-40 w-40 rounded-full blur-[100px] transition-colors duration-500 ${
              isDark
                ? 'bg-[radial-gradient(circle,rgba(199,160,245,0.6)_0%,rgba(17,6,35,0)_70%)]'
                : 'bg-[radial-gradient(circle,rgba(224,195,252,0.7)_0%,rgba(250,245,255,0)_80%)]'
            }`}
          />
          <div className="relative space-y-6">
            <h3 className="text-lg font-semibold">Integrate with the tools you already use</h3>
            <p className={`${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>
              Sync with Notion, Super, Webflow, Framer, and any custom site. Automate alerts to Slack or Discord, and push proof-of-record into Airtable or HubSpot with one click.
            </p>
            <div className="grid gap-4 text-sm">
              {['Slack + Discord alerts', 'Razorpay & Stripe payouts', 'Google Drive evidence locker', 'Notion & Airtable exports'].map((item) => (
                <div
                  key={item}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition-colors duration-500 ${
                    isDark
                      ? 'border-white/15 bg-white/5 text-white/75'
                      : 'border-purple-200 bg-white text-[#5C2D92] shadow-[0_12px_35px_rgba(187,156,236,0.2)]'
                  }`}
                >
                  <span>{item}</span>
                  <span className={isDark ? 'text-white/40' : 'text-[#8F6BC5]'}>↗</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
