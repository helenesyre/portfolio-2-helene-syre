"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../ui/Logo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  // Pathname for active link highlighting
  const pathname = usePathname();
  // Determine if current page is home for styling purposes
  const isHome = pathname === "/";
  // Navigation links
  const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];
  const socialLinks = [
    { href: "https://github.com/helenesyre", icon: faGithub, label: "GitHub" },
    {
      href: "https://www.instagram.com/syre_design/",
      icon: faInstagram,
      label: "Instagram",
    },
    {
      href: "https://www.linkedin.com/in/helene-syre/",
      icon: faLinkedinIn,
      label: "LinkedIn",
    },
  ];
  // Mobile menu
  const [isOpen, setIsOpen] = useState(false);
  function toggleIsOpen() {
    setIsOpen(!isOpen);
  }

  return (
    <nav
      className={`flex items-center justify-between px-6 md:px-10 lg:px-16 py-8 ${isHome ? "absolute top-0 left-0 w-full z-50" : ""}`}
    >
      <Link href="/">
        <span className="sr-only">Home</span>
        <Logo />
      </Link>
      <ul className="gap-8 hidden md:flex">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`hover:text-bluebell-500 transition-colors duration-300 ${pathname === link.href ? "text-bluebell-500" : ""}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <ul className="hidden md:flex gap-6">
        {socialLinks.map((social) => (
          <li key={social.href}>
            <Link href={social.href} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon
                icon={social.icon}
                className="text-xl text-white-500 hover:text-bluebell-500 transition-colors duration-300"
                aria-label={social.label}
              />
            </Link>
          </li>
        ))}
      </ul>
      {/* Mobile menu button */}
      <button
        className="md:hidden cursor-pointer"
        onClick={toggleIsOpen}
        aria-label="Toggle menu"
      >
        {/* Icon for mobile menu */}
        <Menu
          size={28}
          strokeWidth={1.5}
          className="text-white-500 hover:text-bluebell-500 transition-all ease-in duration-300"
        />
      </button>
      {/* Mobile menu */}
      {isOpen && (
        <div className="flex flex-col gap-20 md:hidden fixed top-0 left-0 w-full h-screen bg-black-500 px-6 py-20 items-center text-center z-100">
          <button
            className="absolute top-8 right-6 cursor-pointer"
            onClick={toggleIsOpen}
            aria-label="Close menu"
          >
            <X
              size={28}
              strokeWidth={1.5}
              className="text-white-500 hover:text-bluebell-500 transition-all ease-in duration-300"
            />
          </button>
          <ul className="flex flex-col gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-2xl md:text-base hover:text-bluebell-500 transition-colors duration-300 ${pathname === link.href ? "text-bluebell-500" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-row gap-6">
            {socialLinks.map((social) => (
              <li key={social.href}>
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon
                    icon={social.icon}
                    className="text-2xl md:text-xl text-white-500 hover:text-bluebell-500 transition-colors duration-300"
                    aria-label={social.label}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
