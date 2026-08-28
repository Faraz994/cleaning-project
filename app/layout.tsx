import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "./componets/navbar";
import Footer from "./componets/Footer";

export const metadata = {
  title: "Lahore Clean | Professional Cleaning Services",
  description:
    "Professional home, office, sofa, carpet and deep cleaning services in Lahore.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main>{children}</main>

        <Footer />

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/923001234567"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-whatsapp"
          aria-label="Chat on WhatsApp"
        >
          <span className="whatsapp-icon">💬</span>
          <span className="whatsapp-text">Chat with us</span>
        </a>
      </body>
    </html>
  );
}