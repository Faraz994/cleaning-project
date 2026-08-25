import Link from "next/link";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <span className="section-label">ABOUT US</span>

        <h1>
          Making Lahore
          <br />
          <span>a little cleaner.</span>
        </h1>

        <p>
          We're a local cleaning service focused on making homes
          and workplaces cleaner, fresher and more comfortable.
        </p>
      </section>

      <section className="about-section">
        <div className="about-grid">
          <div className="about-visual">
            <div className="about-circle">
              🧹
            </div>

            <div className="about-stat">
              <strong>500+</strong>
              <span>Happy Bookings</span>
            </div>
          </div>

          <div className="about-content">
            <span className="section-label">OUR STORY</span>

            <h2>
              Cleaning should be
              <br />
              <span>simple.</span>
            </h2>

            <p>
              Lahore Clean was created with one simple goal:
              make professional cleaning services easier to book
              and more reliable for people in Lahore.
            </p>

            <p>
              Whether you need a regular home cleaning, a deep
              cleaning before an event, or help keeping your office
              clean, we're here to help.
            </p>

            <p>
              We believe good cleaning isn't only about appearance.
              It's about creating a space where you feel comfortable
              and productive.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading">
          <span className="section-label">OUR VALUES</span>

          <h2>
            What matters
            <br />
            <span>to us.</span>
          </h2>
        </div>

        <div className="values-grid">
          <div className="value-card">
            <span>🤝</span>
            <h3>Trust</h3>
            <p>
              We treat your home and property with respect.
            </p>
          </div>

          <div className="value-card">
            <span>⭐</span>
            <h3>Quality</h3>
            <p>
              We focus on doing the job properly, not just quickly.
            </p>
          </div>

          <div className="value-card">
            <span>⏰</span>
            <h3>Reliability</h3>
            <p>
              We respect your schedule and communicate clearly.
            </p>
          </div>

          <div className="value-card">
            <span>❤️</span>
            <h3>Care</h3>
            <p>
              We care about the experience we provide to every
              customer.
            </p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div>
          <strong>500+</strong>
          <span>Bookings</span>
        </div>

        <div>
          <strong>4.9/5</strong>
          <span>Average Rating</span>
        </div>

        <div>
          <strong>7</strong>
          <span>Days a Week</span>
        </div>

        <div>
          <strong>Lahore</strong>
          <span>Our Home</span>
        </div>
      </section>

      <section className="cta-section">
        <div>
          <span className="section-label">LET'S WORK TOGETHER</span>

          <h2>
            Ready for a
            <br />
            <span>cleaner space?</span>
          </h2>

          <Link href="/booking" className="white-btn">
            Book a Cleaning →
          </Link>
        </div>
      </section>
    </>
  );
}