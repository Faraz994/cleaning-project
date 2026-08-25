const faqs = [
  {
    question: "Do you provide same-day cleaning?",
    answer:
      "Yes, same-day availability depends on your location and schedule. Contact us to check current slots.",
  },
  {
    question: "Do you bring your own cleaning supplies?",
    answer:
      "Absolutely. We bring professional-grade equipment and eco-friendly products for most services.",
  },
  {
    question: "Are your cleaners insured and trained?",
    answer:
      "Yes, our team is trained, vetted, and committed to delivering reliable, high-quality service.",
  },
  {
    question: "Can I customize the cleaning package?",
    answer:
      "Yes, we offer flexible packages based on your property size, cleaning frequency, and specific requirements.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">
            FAQ
          </p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Common questions about our service
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-lg font-semibold text-slate-900">
                {faq.question}
              </h3>
              <p className="mt-2 text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
