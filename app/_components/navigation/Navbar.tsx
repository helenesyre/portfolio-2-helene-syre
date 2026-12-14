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

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  return (
    <nav
      className={`flex items-center justify-between px-6 md:px-10 lg:px-16 py-8 ${isHome ? "absolute top-0 left-0 w-full z-50" : ""}`}
    >
      <Link href="/">
        <Logo />
      </Link>
      <ul className="flex gap-8">
        <li>
          <Link
            href="/"
            className={`hover:text-bluebell-500 transition-colors duration-300 ${pathname === "/" ? "text-bluebell-500" : ""}`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/projects"
            className={`hover:text-bluebell-500 transition-colors duration-300 ${pathname === "/projects" ? "text-bluebell-500" : ""}`}
          >
            Projects
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className={`hover:text-bluebell-500 transition-colors duration-300 ${pathname === "/about" ? "text-bluebell-500" : ""}`}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className={`hover:text-bluebell-500 transition-colors duration-300 ${pathname === "/contact" ? "text-bluebell-500" : ""}`}
          >
            Contact
          </Link>
        </li>
      </ul>
      <ul className="flex gap-6">
        <li>
          <Link
            href="https://github.com/helenesyre"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faGithub}
              className="text-xl text-white-500 hover:text-bluebell-500 transition-colors duration-300"
            />
          </Link>
        </li>
        <li>
          <Link
            href="https://www.instagram.com/syre_design/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faInstagram}
              className="text-xl text-white-500 hover:text-bluebell-500 transition-colors duration-300"
            />
          </Link>
        </li>
        <li>
          <Link
            href="https://www.linkedin.com/in/helene-syre/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faLinkedinIn}
              className="text-xl text-white-500 hover:text-bluebell-500 transition-colors duration-300"
            />
          </Link>
        </li>
      </ul>
    </nav>
  );
}
