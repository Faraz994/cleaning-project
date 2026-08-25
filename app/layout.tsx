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
      </body>
    </html>
  );
}