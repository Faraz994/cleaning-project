const reasons = [
  {
    title: "Experienced Team",
    text: "Our trained professionals bring expertise, care, and consistency to every job.",
  },
  {
    title: "Eco-Friendly Products",
    text: "We use safe, effective cleaning solutions that protect your family, pets, and property.",
  },
  {
    title: "On-Time Service",
    text: "Punctual scheduling and respectful staff make each service hassle-free and efficient.",
  },
  {
    title: "Transparent Pricing",
    text: "No hidden fees—clear quotes and value-driven packages for every home or business.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">
            Why Choose Us
          </p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Quality you can trust, service you can rely on
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-xl text-amber-700">
                ✓
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                {reason.title}
              </h3>
              <p className="mt-3 text-slate-600">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
