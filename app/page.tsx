import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <main>
        <h1>Welcome to My Portfolio</h1>
        <p>Explore my projects and get to know my work.</p>
        <div>
          <Link href="/projects">View Projects</Link>
          <Link href="/about">About Me</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </main>
    </div>
  );
}
