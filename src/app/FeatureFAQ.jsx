const faqs = [
  {
    question: 'Do I need to move my site to use Cogito Layer?',
    answer:
      'No. Install a lightweight script or use our browser overlay to attach the layer to any domain you control. We support static sites, CMS builds, and web-app frameworks.',
  },
  {
    question: 'How does the credibility score work?',
    answer:
      'We combine verified identity, participation history, and peer endorsements to compute a dynamic score. Only you decide what is shown publicly while the score powers moderation and gating.',
  },
  {
    question: 'Can I charge for access or tips?',
    answer:
      'Yes. Enable paid notes, subscriber-only rooms, or tip jars with built-in Stripe and Razorpay integrations. Funds settle instantly to your connected accounts.',
  },
  {
    question: 'Is the layer secure for regulated industries?',
    answer:
      'We provide audit trails, role-based access, and data residency options. SOC2 and GDPR-compliant storage keeps conversations private and compliant.',
  },
];

export default function FeatureFAQ({ theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="w-full" data-aos="fade-up" data-aos-delay="240">
      <div className="flex flex-col gap-6 text-center" data-aos="fade-up" data-aos-delay="260">
        <p
          className={`text-xs uppercase tracking-[0.32em] transition-colors duration-500 ${
            isDark ? 'text-[#C4B5FD]' : 'text-[#8F6BC5]'
          }`}
        >
          FAQ
        </p>
        <h2
          className={`text-4xl font-semibold transition-colors duration-500 ${
            isDark ? 'text-white' : 'text-[#1C0F2F]'
          }`}
        >
          Answers before you plug into the layer.
        </h2>
        <p
          className={`mx-auto max-w-2xl text-base transition-colors duration-500 ${
            isDark ? 'text-white/65' : 'text-[#5B3F8A]'
          }`}
        >
          Still curious? Drop us a note and we’ll tailor a walkthrough for your workflow.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2" data-aos="fade-up" data-aos-delay="300">
        {faqs.map((faq) => (
          <article
            key={faq.question}
            className={`rounded-3xl border p-6 transition-colors duration-500 ${
              isDark
                ? 'border-white/10 bg-white/5 text-white shadow-[0_20px_60px_rgba(20,8,42,0.4)]'
                : 'border-purple-100 bg-white text-[#1C0F2F] shadow-[0_20px_60px_rgba(185,154,233,0.25)]'
            }`}
          >
            <h3 className="text-lg font-semibold">{faq.question}</h3>
            <p className={`${isDark ? 'text-white/70' : 'text-[#5B3F8A]'}`}>{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
