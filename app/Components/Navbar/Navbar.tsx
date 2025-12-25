"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

type NavbarProps = {
  assets: {
    close_icon: string;
  };
};

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/AboutPage" },
  { label: "About Us", href: "/UI-Components/About" },
  { label: "Blogs", href: "/UI-Components/Blogs" },
  { label: "Contact", href: "/UI-Components/Contact" },
];

const Navbar: React.FC<NavbarProps> = ({ assets }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isFixed, setIsFixed] = useState(false);

  const toggleDropdown = (label: string) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`
        w-full bg-[#0d011a] shadow-sm transition-all py-4 lg:py-2 duration-500
        ${isFixed ? "fixed top-0 left-0 z-50 fixed-nav" : ""}
      `}
    >
      <div className="flex items-center justify-between px-[8%] lg:px-[12%] pb-2 lg:pb-0 text-white">
        {/* Logo */}
        <Link href="/" className="text-4xl font-bold Merienda text-white">
          Ant<span className="text-(--brand-gradient)">Linc</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex space-x-6 menu-link relative">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label} className="relative group z-9999">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-lg font-semibold"
                >
                  {link.label}
                </Link>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-lg font-semibold"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Call Button */}
        <button className="nav-button items-center cursor-pointer font-bold p-3 hidden lg:flex">
          <i className="bi bi-telephone pe-3 text-2xl">
            <div className="flex flex-col items-start">
              <p className="text-white font-medium">Need Help?</p>
              (234)+123 456 786
            </div>
          </i>
        </button>

        {/* Mobile Nav Header */}
        <div className="lg:hidden flex items-center justify-between gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-2xl focus:outline-none"
          >
            <span className="text-white">☰</span>
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300
    ${mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
    lg:hidden`}
      ></div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-60 bg-primary text-white
    transform transition-transform duration-300 ease-in-out
    ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}
    lg:hidden flex flex-col gap-5 pt-20 pl-10`}
      >
        {/* Close Icon */}
        <img
          src="close_icon.svg"
          alt="Close menu"
          className="w-5 absolute right-4 top-4 cursor-pointer"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Menu Links */}
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-medium hover:border-b w-fit"
          >
            {link.label}
          </Link>
        ))}
      </div>

    </div>
  );
};

export default Navbar;
