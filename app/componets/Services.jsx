const services = [
  {
    title: "Home Cleaning",
    description:
      "Routine cleaning for bedrooms, kitchens, bathrooms, and living spaces with perfection in every corner.",
  },
  {
    title: "Office Cleaning",
    description:
      "Professional cleaning services for workspaces to keep your environment fresh, productive, and impressive.",
  },
  {
    title: "Deep Cleaning",
    description:
      "Thorough cleaning for neglected spaces, including hard-to-reach areas, tiles, vents, and appliances.",
  },
  {
    title: "Carpet Cleaning",
    description:
      "Advanced carpet shampooing and stain removal to restore softness, hygiene, and beauty.",
  },
  {
    title: "Window Cleaning",
    description:
      "Crystal-clear glass cleaning for homes and offices, improving brightness and curb appeal.",
  },
  {
    title: "Move-In / Move-Out",
    description:
      "Detailed cleaning packages to prepare spaces before moving in or after leaving a property.",
  },
];

export default function Services() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            Our Services
          </p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Cleaning solutions tailored to your needs
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-xl font-bold text-sky-700">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-3 text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
