import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link href="/" className="logo footer-logo">
            <span className="logo-icon">✦</span>
            Lahore<span>Clean</span>
          </Link>

          <p>
            Professional and reliable cleaning services for homes,
            offices and businesses across Lahore.
          </p>

          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-link"
          >
            WhatsApp Us
          </a>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h3>Services</h3>

          <Link href="/services">Home Cleaning</Link>
          <Link href="/services">Deep Cleaning</Link>
          <Link href="/services">Sofa Cleaning</Link>
          <Link href="/services">Carpet Cleaning</Link>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>

          <p>📍 Lahore, Pakistan</p>
          <p>📞 +92 300 1234567</p>
          <p>✉️ hello@lahoreclean.com</p>
          <p>🕐 Mon - Sun: 8AM - 8PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Lahore Clean. All rights reserved.</p>
      </div>
    </footer>
  );
}