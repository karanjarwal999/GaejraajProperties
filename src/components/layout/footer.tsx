import Link from "next/link";
import {
  FaBuilding,
  FaChevronRight,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Lands & Plots", href: "/products/lands" },
  { label: "Homes & Flats", href: "/products/homes" },
  { label: "Reviews", href: "/reviews" },
];

const services = [
  "Property Buying",
  "Property Selling",
  "Home Loans",
  "Legal Assistance",
];

export default function Footer() {
  return (
    <footer className="footer-gradient text-white/90">
      <div className="mx-auto w-full max-w-387.5 px-5 py-20 pb-7.5">
        <div className="mb-12.5 grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="flex flex-col items-start">
            <Link href="/">
              <div className="header-logo-icon mr-3.75 flex h-12.5 w-12.5 animate-[logoFloat_6s_ease-in-out_infinite] items-center justify-center rounded-xl">
                <FaBuilding className="text-2xl text-white/90" />
              </div>

              <div className="flex flex-col mt-3">
                <h1 className="header-brand-title m-0 text-[28px] font-extrabold leading-none tracking-[-0.5px]">
                  Gaejraaj Properties
                </h1>
              </div>
            </Link>

            <p className="mt-3.75 max-w-75 text-white/90/70">
              Providing premium real estate solutions with transparency, trust,
              and technology since 2008.
            </p>

            <div className="mt-5 flex gap-3.75">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/90 transition duration-500 hover:-translate-y-1.25 hover:bg-[linear-gradient(135deg,#8338ec_0%,#ff006e_100%)]"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/90 transition duration-500 hover:-translate-y-1.25 hover:bg-[linear-gradient(135deg,#8338ec_0%,#ff006e_100%)]"
              >
                <FaXTwitter size={14} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/90 transition duration-500 hover:-translate-y-1.25 hover:bg-[linear-gradient(135deg,#8338ec_0%,#ff006e_100%)]"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/90 transition duration-500 hover:-translate-y-1.25 hover:bg-[linear-gradient(135deg,#8338ec_0%,#ff006e_100%)]"
              >
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6.25 text-[1.3rem] font-semibold text-white/90">
              Quick Links
            </h4>
            <ul className="list-none">
              {quickLinks.map((item) => (
                <li key={item.href} className="mb-3">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-white/90/70 transition duration-300 hover:translate-x-1.25 hover:text-white/90"
                  >
                    <FaChevronRight className="text-[12px]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6.25 text-[1.3rem] font-semibold text-white/90">
              Our Services
            </h4>
            <ul className="list-none">
              {services.map((item) => (
                <li key={item} className="mb-3">
                  <span className="inline-flex items-center gap-2 text-white/90/70">
                    <FaChevronRight className="text-[12px]" />
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6.25 text-[1.3rem] font-semibold text-white/90">
              Contact Us
            </h4>
            <ul className="list-none">
              <li className="mb-3">
                <a
                  href="#"
                  className="inline-flex items-start gap-2 text-white/90/70 transition duration-300 hover:translate-x-1.25 hover:text-white/90"
                >
                  <FaMapMarkerAlt className="mt-1 text-[12px]" />
                  123 Property Street, Business City
                </a>
              </li>
              <li className="mb-3">
                <a
                  href="tel:+911234567890"
                  className="inline-flex items-center gap-2 text-white/90/70 transition duration-300 hover:translate-x-1.25 hover:text-white/90"
                >
                  <FaPhone className="text-[12px]" />
                  +91 12345 67890
                </a>
              </li>
              <li className="mb-3">
                <a
                  href="mailto:info@gaejraajproperties.com"
                  className="inline-flex items-center gap-2 text-white/90/70 transition duration-300 hover:translate-x-1.25 hover:text-white/90"
                >
                  <FaEnvelope className="text-[12px]" />
                  info@gaejraajproperties.com
                </a>
              </li>
              <li className="mb-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-white/90/70 transition duration-300 hover:translate-x-1.25 hover:text-white/90"
                >
                  <FaClock className="text-[12px]" />
                  Mon-Sat: 9:00 AM - 8:00 PM
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7.5 text-center text-[14px] text-white/90/50">
          <p>
            © 2026 Gaejraaj Properties. All Rights Reserved. |{" "}
            <Link href="/privacy-policy" className="text-white/90/70">
              Privacy Policy
            </Link>{" "}
            |{" "}
            <Link href="/terms-of-service" className="text-white/90/70">
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
