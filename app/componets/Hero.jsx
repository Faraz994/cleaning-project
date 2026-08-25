export default function Hero() {
  return (
    <section className="bg-linear-to-r from-slate-900 via-slate-800 to-sky-900 text-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-sky-100">
              Trusted Cleaning Experts in Lahore
            </p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Sparkling spaces, stress-free living.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-200">
              We provide reliable home, office, and deep cleaning solutions with
              eco-friendly products and trained professionals.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/booking"
                className="rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-amber-400">
                Book a Cleaning
              </a>
              <a
                href="/services"
                className="rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Explore Services
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-8 text-sm text-slate-200">
              <div>
                <p className="text-2xl font-bold text-white">2,500+</p>
                <span>Happy Clients</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">8+ Years</p>
                <span>Experience</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">4.9/5</p>
                <span>Average Rating</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-sm">
            <div className="rounded-2xl bg-white p-6 text-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Today’s schedule
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">
                    12 cleanings booked
                  </h2>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Available
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-xl bg-slate-100 p-4">
                  <div>
                    <p className="font-semibold">Home Deep Clean</p>
                    <p className="text-sm text-slate-500">9:00 AM</p>
                  </div>
                  <span className="text-sm font-medium text-sky-700">
                    Lahore
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-100 p-4">
                  <div>
                    <p className="font-semibold">Office Cleaning</p>
                    <p className="text-sm text-slate-500">1:30 PM</p>
                  </div>
                  <span className="text-sm font-medium text-sky-700">
                    Gulberg
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-100 p-4">
                  <div>
                    <p className="font-semibold">Carpet Shampoo</p>
                    <p className="text-sm text-slate-500">4:00 PM</p>
                  </div>
                  <span className="text-sm font-medium text-sky-700">
                    Model Town
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
