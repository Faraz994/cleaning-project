"use client";

import { useState } from "react";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const service = formData.get("service");
    const date = formData.get("date");
    const time = formData.get("time");
    const area = formData.get("area");
    const address = formData.get("address");
    const instructions = formData.get("instructions");

    const message = `*New Cleaning Booking Request* 🧽\n\n` +
      `👤 *Name:* ${name}\n` +
      `📞 *Phone:* ${phone}\n` +
      `✉️ *Email:* ${email || "N/A"}\n\n` +
      `🧹 *Service:* ${service}\n` +
      `📅 *Date:* ${date}\n` +
      `⏰ *Time:* ${time}\n` +
      `📍 *Area:* ${area}\n` +
      `🏠 *Address:* ${address}\n\n` +
      `📝 *Instructions:* ${instructions || "None"}`;

    const whatsappUrl = `https://wa.me/923001234567?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero">
        <span className="section-label">BOOK A CLEANING</span>

        <h1>
          Let&apos;s get your space
          <br />
          <span>clean.</span>
        </h1>

        <p>
          Fill out the form below and our team will contact you
          to confirm your booking.
        </p>
      </section>

      <section className="booking-section">
        <div className="booking-container">
          <div className="booking-info">
            <span className="section-label">EASY BOOKING</span>

            <h2>
              Book your cleaning
              <br />
              in a few steps.
            </h2>

            <p>
              Tell us what you need, where you are located and your
              preferred date and time.
            </p>

            <div className="booking-benefits">
              <div>
                <span>✓</span>
                <div>
                  <strong>Quick Response</strong>
                  <p>We&apos;ll contact you to confirm.</p>
                </div>
              </div>

              <div>
                <span>✓</span>
                <div>
                  <strong>Flexible Scheduling</strong>
                  <p>Choose a convenient time.</p>
                </div>
              </div>

              <div>
                <span>✓</span>
                <div>
                  <strong>Professional Service</strong>
                  <p>Our team handles the cleaning.</p>
                </div>
              </div>
            </div>

            <div className="booking-contact">
              <small>Prefer WhatsApp?</small>

              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
              >
                💬 Chat with us on WhatsApp
              </a>
            </div>
          </div>

          <div className="booking-form-card">
            {submitted ? (
              <div className="success-message">
                <div className="success-icon">✓</div>

                <h2>Booking Request Sent!</h2>

                <p>
                  Thank you. Our team will contact you shortly to
                  confirm your booking.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="outline-btn"
                >
                  Make Another Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-section">
                  <h3>Your Information</h3>

                  <div className="form-grid">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="03XX XXXXXXX"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Cleaning Details</h3>

                  <div className="form-group">
                    <label>Service *</label>

                    <select name="service" required defaultValue="">
                      <option value="" disabled>
                        Select a service
                      </option>

                      <option>Home Cleaning</option>
                      <option>Deep Cleaning</option>
                      <option>Sofa Cleaning</option>
                      <option>Carpet Cleaning</option>
                      <option>Office Cleaning</option>
                      <option>Bathroom Cleaning</option>
                    </select>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label>Date *</label>

                      <input type="date" name="date" required />
                    </div>

                    <div className="form-group">
                      <label>Preferred Time *</label>

                      <select name="time" required defaultValue="">
                        <option value="" disabled>
                          Select time
                        </option>

                        <option>8:00 AM - 10:00 AM</option>
                        <option>10:00 AM - 12:00 PM</option>
                        <option>12:00 PM - 2:00 PM</option>
                        <option>2:00 PM - 4:00 PM</option>
                        <option>4:00 PM - 6:00 PM</option>
                        <option>6:00 PM - 8:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Location</h3>

                  <div className="form-group">
                    <label>Area *</label>

                    <select name="area" required defaultValue="">
                      <option value="" disabled>
                        Select your area
                      </option>

                      <option>DHA Lahore</option>
                      <option>Gulberg</option>
                      <option>Johar Town</option>
                      <option>Model Town</option>
                      <option>Bahria Town</option>
                      <option>Wapda Town</option>
                      <option>Garden Town</option>
                      <option>Cantt</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Complete Address *</label>

                    <textarea
                      name="address"
                      rows="3"
                      placeholder="Enter your complete address"
                      required
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>Additional Instructions</label>

                    <textarea
                      name="instructions"
                      rows="3"
                      placeholder="Anything else we should know?"
                    ></textarea>
                  </div>
                </div>

                <button type="submit" className="primary-btn submit-btn">
                  Submit Booking Request →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}