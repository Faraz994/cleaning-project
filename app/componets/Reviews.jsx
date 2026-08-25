const reviews = [
  {
    name: "Ayesha M.",
    text: "Very professional and punctual. My apartment looked spotless after the deep cleaning service.",
  },
  {
    name: "Ali R.",
    text: "Their team was friendly, efficient, and very careful with our office space. Highly recommended.",
  },
  {
    name: "Sara K.",
    text: "The carpet cleaning service was amazing. The quality and attention to detail were outstanding.",
  },
];

export default function Reviews() {
  return (
    <section className="bg-slate-100 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            Reviews
          </p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            What our clients say
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="mb-4 text-amber-500">★★★★★</div>
              <p className="text-slate-600">“{review.text}”</p>
              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="font-semibold text-slate-900">{review.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
