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
      "A detailed cleaning service for homes that need extra attention and a complete refresh.",
  },
  {
    icon: "🛋️",
    title: "Sofa Cleaning",
    description:
      "Remove dust, stains and unwanted odors from your sofas and upholstery.",
  },
  {
    icon: "🧹",
    title: "Carpet Cleaning",
    description:
      "Professional carpet cleaning to help remove dirt, dust and everyday stains.",
  },
  {
    icon: "🏢",
    title: "Office Cleaning",
    description:
      "Keep your workplace clean, organized and welcoming for employees and visitors.",
  },
  {
    icon: "🚿",
    title: "Bathroom Cleaning",
    description:
      "Thorough bathroom cleaning focusing on tiles, floors, sinks, showers and fixtures.",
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
            <div className="hero-badge">
              ⭐ Trusted Cleaning Services in Lahore
            </div>

            <h1>
              A Cleaner Home.
              <br />
              <span>A Better Life.</span>
            </h1>

            <p>
              Professional cleaning services for homes, offices and
              businesses in Lahore. We take care of the cleaning so
              you can focus on what matters.
            </p>

            <div className="hero-buttons">
              <Link href="/booking" className="primary-btn">
                Book a Cleaning →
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
              <span>Professional Cleaning</span>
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

              <span className="available">
                ● Available
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="section-heading">
          <span className="section-label">OUR SERVICES</span>

          <h2>
            Cleaning services
            <br />
            <span>made for you.</span>
          </h2>

          <p>
            From regular home cleaning to detailed deep cleaning,
            choose the service that fits your needs.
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

      {/* WHY US */}
      <section className="why-section">
        <div className="why-container">
          <div className="why-image">
            <div className="image-placeholder">
              🧼
            </div>

            <div className="experience-card">
              <strong>5+</strong>
              <span>Years of<br />Experience</span>
            </div>
          </div>

          <div className="why-content">
            <span className="section-label">WHY LAHORE CLEAN?</span>

            <h2>
              We don't just clean.
              <br />
              <span>We care.</span>
            </h2>

            <p>
              Our goal is simple: provide reliable cleaning services
              that make your home or workplace feel fresh, comfortable
              and enjoyable.
            </p>

            <div className="benefits">
              <div className="benefit">
                <span>✓</span>
                <div>
                  <h3>Professional Team</h3>
                  <p>Trained cleaning professionals.</p>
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
                  <p>Book your cleaning in just a few steps.</p>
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
            Clean home in
            <br />
            <span>three simple steps.</span>
          </h2>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Choose a Service</h3>
            <p>
              Select the cleaning service that matches your needs.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">02</div>
            <h3>Book a Time</h3>
            <p>
              Choose your preferred date and provide your location.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">03</div>
            <h3>We Do the Cleaning</h3>
            <p>
              Our team arrives and takes care of the cleaning.
            </p>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="areas-section">
        <div className="section-heading">
          <span className="section-label">AREAS WE SERVE</span>

          <h2>
            Cleaning services
            <br />
            <span>across Lahore.</span>
          </h2>

          <p>
            We provide cleaning services in many areas of Lahore.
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
          <span className="section-label">READY FOR A CLEANER SPACE?</span>

          <h2>
            Let's make your space
            <br />
            <span>shine.</span>
          </h2>

          <p>
            Book a professional cleaning service today.
          </p>

          <Link href="/booking" className="white-btn">
            Book Your Cleaning →
          </Link>
        </div>
      </section>
    </>
  );
}