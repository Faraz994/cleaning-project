import Link from "next/link";

const services = [
  {
    icon: "🏠",
    title: "Home Cleaning",
    description:
      "Keep your home fresh, clean and comfortable with our professional home cleaning service.",
  },
  {
    icon: "✨",
    title: "Deep Cleaning",
    description:
      "Detailed cleaning for homes that need extra attention and a complete refresh.",
  },
  {
    icon: "🛋️",
    title: "Sofa Cleaning",
    description:
      "Remove dust, stains and unwanted odors from sofas and upholstery.",
  },
  {
    icon: "🧹",
    title: "Carpet Cleaning",
    description:
      "Professional carpet cleaning to remove dirt, dust and everyday stains.",
  },
  {
    icon: "🏢",
    title: "Office Cleaning",
    description:
      "Keep your workplace clean, organized and welcoming for everyone.",
  },
  {
    icon: "🚿",
    title: "Bathroom Cleaning",
    description:
      "Thorough cleaning of tiles, floors, sinks, showers and fixtures.",
  },
  {
    icon: "🔧",
    title: "Plumbing",
    description:
      "Reliable plumbing help for leaks, taps, pipes, fittings and common repairs.",
  },
  {
    icon: "🧰",
    title: "Helper Service",
    description:
      "Reliable helpers for household tasks, moving, lifting and everyday assistance.",
  },
];

const areas = [
  "DHA Lahore",
  "Gulberg",
  "Johar Town",
  "Model Town",
  "Bahria Town",
  "Wapda Town",
  "Garden Town",
  "Cantt",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">⭐ Trusted Home Services in Lahore</div>

            <h1>
              A Cleaner Home.
              <br />
              <span>A Better Life.</span>
            </h1>

            <p>
              Professional cleaning, plumbing and helper services for homes,
              offices and businesses in Lahore. We take care of the work so you
              can focus on what matters.
            </p>

            <div className="hero-buttons">
              <Link href="/booking" className="primary-btn">
                Book a Service →
              </Link>

              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                💬 WhatsApp Us
              </a>
            </div>

            <div className="hero-trust">
              <div>
                <strong>500+</strong>
                <span>Bookings</span>
              </div>

              <div>
                <strong>4.9/5</strong>
                <span>Customer Rating</span>
              </div>

              <div>
                <strong>7 Days</strong>
                <span>Available</span>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-top">
              <span>🧽</span>
              <span>Professional Home Services</span>
            </div>

            <div className="cleaning-visual">
              <div className="sparkle sparkle-one">✦</div>
              <div className="sparkle sparkle-two">✦</div>
              <div className="cleaning-icon">🧹</div>
            </div>

            <div className="hero-card-bottom">
              <div>
                <small>Starting from</small>
                <strong>Rs. 2,500</strong>
              </div>

              <span className="available">● Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="section-heading">
          <span className="section-label">OUR SERVICES</span>

          <h2>
            Services
            <br />
            <span>made for you.</span>
          </h2>

          <p>
            From cleaning to plumbing and household help, choose the service
            that fits your needs.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <Link href="/booking">Book service →</Link>
            </div>
          ))}
        </div>

        <div className="center-button">
          <Link href="/services" className="outline-btn">
            View All Services
          </Link>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section">
        <div className="section-heading">
          <span className="section-label">SIMPLE PRICING</span>

          <h2>
            Pricing that
            <br />
            <span>fits your service.</span>
          </h2>

          <p>Prices depend on the service, duration and work required.</p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-icon">⏱️</div>
            <h3>Hourly Services</h3>
            <p>
              Cleaning and helper services can be booked by the hour. Your total
              price depends on the number of hours required.
            </p>
            <strong>Priced per hour</strong>
          </div>

          <div className="pricing-card">
            <div className="pricing-icon">🧽</div>
            <h3>Cleaning Jobs</h3>
            <p>
              Deep cleaning, sofa, carpet and other cleaning prices depend on
              the size and condition of the job.
            </p>
            <strong>Price based on job</strong>
          </div>

          <div className="pricing-card">
            <div className="pricing-icon">🔧</div>
            <h3>Plumbing Services</h3>
            <p>
              Plumbing prices depend on the type of repair, parts and work
              required.
            </p>
            <strong>Quote based on work</strong>
          </div>
        </div>

        <div className="pricing-note">
          💡 <span>Need an exact price?</span> Tell us what you need and
          we&apos;ll provide the best available estimate.
        </div>
      </section>

      {/* WHY US */}
      <section className="why-section">
        <div className="why-container">
          <div className="why-image">
            <div className="image-placeholder">🧼</div>

            <div className="experience-card">
              <strong>5+</strong>
              <span>
                Years of
                <br />
                Experience
              </span>
            </div>
          </div>

          <div className="why-content">
            <span className="section-label">WHY LAHORE CLEAN?</span>

            <h2>
              We don&apos;t just help.
              <br />
              <span>We care.</span>
            </h2>

            <p>
              Our goal is simple: provide reliable home and workplace services
              that make your life easier and your space better.
            </p>

            <div className="benefits">
              <div className="benefit">
                <span>✓</span>
                <div>
                  <h3>Professional Team</h3>
                  <p>Trained and reliable service professionals.</p>
                </div>
              </div>

              <div className="benefit">
                <span>✓</span>
                <div>
                  <h3>Reliable Service</h3>
                  <p>We respect your time and schedule.</p>
                </div>
              </div>

              <div className="benefit">
                <span>✓</span>
                <div>
                  <h3>Quality Focused</h3>
                  <p>We pay attention to the details.</p>
                </div>
              </div>

              <div className="benefit">
                <span>✓</span>
                <div>
                  <h3>Easy Booking</h3>
                  <p>Book your service in just a few steps.</p>
                </div>
              </div>
            </div>

            <Link href="/about" className="primary-btn">
              Learn More About Us →
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="section-heading">
          <span className="section-label">HOW IT WORKS</span>

          <h2>
            Get it done in
            <br />
            <span>three simple steps.</span>
          </h2>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Choose a Service</h3>
            <p>
              Select cleaning, plumbing or helper service according to your
              needs.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">02</div>
            <h3>Book a Time</h3>
            <p>Choose your preferred date and provide your location.</p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">03</div>
            <h3>We Do the Work</h3>
            <p>Our professional team arrives and takes care of the job.</p>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="areas-section">
        <div className="section-heading">
          <span className="section-label">AREAS WE SERVE</span>

          <h2>
            Home services
            <br />
            <span>across Lahore.</span>
          </h2>

          <p>
            We provide cleaning, plumbing and helper services in many areas of
            Lahore.
          </p>
        </div>

        <div className="areas-grid">
          {areas.map((area) => (
            <div className="area-item" key={area}>
              <span>📍</span>
              {area}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div>
          <span className="section-label">NEED A SERVICE?</span>

          <h2>
            Let&apos;s get your
            <br />
            <span>work done.</span>
          </h2>

          <p>Book cleaning, plumbing or helper services today.</p>

          <Link href="/booking" className="white-btn">
            Book Your Service →
          </Link>
        </div>
      </section>
    </>
  );
}
