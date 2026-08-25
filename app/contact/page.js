"use client";

import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="page-hero">
        <span className="section-label">CONTACT US</span>

        <h1>
          Let's talk about
          <br />
          <span>your cleaning needs.</span>
        </h1>

        <p>
          Have a question? Need a custom quote? Send us a message
          and we'll get back to you.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-info">
            <span className="section-label">GET IN TOUCH</span>

            <h2>
              We're here
              <br />
              <span>to help.</span>
            </h2>

            <p>
              Contact us through WhatsApp, phone or email. Our team
              is available seven days a week.
            </p>

            <div className="contact-items">
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-icon">💬</div>

                <div>
                  <small>WhatsApp</small>
                  <strong>+92 300 1234567</strong>
                </div>
              </a>

              <a
                href="tel:+923001234567"
                className="contact-item"
              >
                <div className="contact-icon">📞</div>

                <div>
                  <small>Phone</small>
                  <strong>+92 300 1234567</strong>
                </div>
              </a>

              <a
                href="mailto:hello@lahoreclean.com"
                className="contact-item"
              >
                <div className="contact-icon">✉️</div>

                <div>
                  <small>Email</small>
                  <strong>hello@lahoreclean.com</strong>
                </div>
              </a>

              <div className="contact-item">
                <div className="contact-icon">📍</div>

                <div>
                  <small>Service Area</small>
                  <strong>Lahore, Pakistan</strong>
                </div>
              </div>
            </div>

            <div className="working-hours">
              <h3>Working Hours</h3>

              <div>
                <span>Monday - Sunday</span>
                <strong>8:00 AM - 8:00 PM</strong>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {sent ? (
              <div className="success-message">
                <div className="success-icon">✓</div>

                <h2>Message Sent!</h2>

                <p>
                  Thanks for contacting us. We'll get back to you
                  shortly.
                </p>

                <button
                  onClick={() => setSent(false)}
                  className="outline-btn"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2>Send us a message</h2>

                <div className="form-group">
                  <label>Your Name *</label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>

                  <input
                    type="tel"
                    placeholder="03XX XXXXXXX"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Subject *</label>

                  <select required defaultValue="">
                    <option value="" disabled>
                      Select a subject
                    </option>

                    <option>General Question</option>
                    <option>Cleaning Service</option>
                    <option>Pricing</option>
                    <option>Custom Quote</option>
                    <option>Existing Booking</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Message *</label>

                  <textarea
                    rows="5"
                    placeholder="How can we help?"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="primary-btn submit-btn"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}