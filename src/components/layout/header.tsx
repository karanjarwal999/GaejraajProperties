"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaBuilding, FaBars, FaTimes, FaUserCircle } from "react-icons/fa";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Lands", href: "/products/lands" },
  { label: "Homes & Flats", href: "/products/homes" },
  { label: "Reviews", href: "/reviews" },
  { label: "Profile", href: "/profile" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b border-white/5 bg-[rgba(15,26,44,0.95)] backdrop-blur-md transition-all duration-500 ${
        scrolled ? "py-3.75 shadow-[0_5px_20px_rgba(0,0,0,0.1)]" : "py-5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-387.5 items-center justify-between px-5">
        <Link href="/" className="relative flex items-center">
          <div className="header-logo-icon mr-3.75 flex h-12.5 w-12.5 animate-[logoFloat_6s_ease-in-out_infinite] items-center justify-center rounded-xl">
            <FaBuilding className="text-2xl text-white" />
          </div>

          <div className="flex flex-col">
            <h1 className="header-brand-title m-0 text-[28px] font-extrabold leading-none tracking-[-0.5px]">
              Gaejraaj Properties
            </h1>
            <span className="mt-1 text-[12px] font-medium uppercase tracking-[2px] text-white/70">
              Premium Real Estate
            </span>
          </div>
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex list-none items-center">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href} className="relative mx-3.75">
                  <Link
                    href={item.href}
                    className={`group text-white/90! relative inline-block py-2 text-[15px] font-medium transition duration-300 ${
                      isActive ? "text-white" : " hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[linear-gradient(135deg,#8338ec_0%,#ff006e_100%)] transition-all duration-500 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center text-white/90 gap-3.75 max-[768px]:gap-2.5">
          <Link
            href="/auth/login"
            className="hidden items-center rounded-[50px] border border-white/10 bg-white/10 px-6 py-2.5 text-[14px] font-medium text-white backdrop-blur-[5px] transition duration-500 hover:-translate-y-0.5 hover:bg-white/15 md:flex max-[768px]:px-4 max-[768px]:py-2 max-[768px]:text-[13px]"
          >
            <FaUserCircle className="mr-2 text-base" />
            Login / Register
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="text-white lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-full opacity-0"
        } fixed left-0 top-20 z-999 w-full bg-[linear-gradient(135deg,#0f1a2c_0%,#1a3a5f_100%)] px-5 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-all duration-500`}
      >
        <ul className="flex list-none flex-col">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href} className="my-2.5">
                <Link
                  href={item.href}
                  className={`block text-white/90! py-2 text-[15px] font-medium transition ${
                    isActive ? "text-white" : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/auth/login"
          className="mt-3 text-white/90! inline-flex items-center rounded-[50px] border border-white/10 bg-white/10 px-5 py-2.5 text-[14px] font-medium backdrop-blur-[5px]"
        >
          <FaUserCircle className="mr-2 text-base" />
          Login / Register
        </Link>
      </div>
    </header>
  );
}
