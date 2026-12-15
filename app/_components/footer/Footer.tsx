import Link from "next/link";
import Logo from "../ui/Logo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between px-6 md:px-10 lg:px-16 py-8 bg-bluebell-500">
      <Link href="/">
        <span className="sr-only text-black-500">Home</span>
        <Logo textColor="#0c0c0c" accentColor="#0c0c0c" />
      </Link>
      <ul className="flex gap-6">
        <li>
          <Link
            href="https://github.com/helenesyre"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faGithub}
              className="text-xl text-black-500 hover:text-white-500 transition-colors duration-300"
              aria-label="GitHub"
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
              className="text-xl text-black-500 hover:text-white-500 transition-colors duration-300"
              aria-label="Instagram"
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
              className="text-xl text-black-500 hover:text-white-500 transition-colors duration-300"
              aria-label="LinkedIn"
            />
          </Link>
        </li>
      </ul>
    </footer>
  );
}
