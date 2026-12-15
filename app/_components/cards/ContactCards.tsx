import Link from "next/link";
import { Mail } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

export default function ContactCard() {
  return (
    <ul className="flex flex-col gap-6">
      <li className="flex items-center gap-8">
        <Link
          href="mailto:syrehelene@gmail.com"
          className="inline-flex p-4 bg-dark-gray-500 text-white-500 rounded-lg hover:bg-dark-gray-400 transition-all ease-in duration-300 group"
        >
          <Mail
            size={24}
            strokeWidth={1.5}
            className="group-hover:scale-110 transition-all ease-in duration-300"
            aria-label="Email"
          />
        </Link>
        <div>
          <p className="lead-text mb-1">Email</p>
          <a
            href="mailto:syrehelene@gmail.com"
            className="text-white-500/70 hover:text-bluebell-500 transition-all ease-in duration-300"
          >
            syrehelene@gmail.com
          </a>
        </div>
      </li>
      <li className="flex items-center gap-8">
        <Link
          href="https://www.linkedin.com/in/helene-syre"
          className="inline-flex p-4 bg-dark-gray-500 text-white-500 rounded-lg hover:bg-dark-gray-400 transition-all ease-in duration-300 group"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon
            icon={faLinkedinIn}
            className="text-xl group-hover:scale-110 transition-all ease-in duration-300"
            aria-label="LinkedIn"
          />
        </Link>
        <div>
          <p className="lead-text mb-1">LinkedIn</p>
          <a
            href="https://www.linkedin.com/in/helene-syre"
            className="text-white-500/70 hover:text-bluebell-500 transition-all ease-in duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            helene-syre
          </a>
        </div>
      </li>
      <li className="flex items-center gap-8">
        <Link
          href="https://github.com/helenesyre"
          className="inline-flex p-4 bg-dark-gray-500 text-white-500 rounded-lg hover:bg-dark-gray-400 transition-all ease-in duration-300 group"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon
            icon={faGithub}
            className="text-xl group-hover:scale-110 transition-all ease-in duration-300"
            aria-label="GitHub"
          />
        </Link>
        <div>
          <p className="lead-text mb-1">GitHub</p>
          <a
            href="https://github.com/helenesyre"
            className="text-white-500/70 hover:text-bluebell-500 transition-all ease-in duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            helenesyre
          </a>
        </div>
      </li>
    </ul>
  );
}
