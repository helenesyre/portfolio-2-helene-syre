import SplineAnimation from "./SplineAnimation";
import Link from "next/link";

export default function Header() {
  return (
    <header className="relative w-full h-screen">
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center pointer-events-none">
        <p className="mb-6 font-heading text-base md:text-lg lg:text-xl 2xl:text-2xl transition-all duration-300">
          Hi! I&apos;m Helene
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl transition-all duration-300">
          <span className="block mb-2">Front-end Developer,</span>
          <span className="block">UI &amp; UX Designer.</span>
        </h1>
        <Link
          href="#projects"
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 font-heading text-white-500/60 pointer-events-auto"
        >
          scroll down
        </Link>
      </div>
      <SplineAnimation />
    </header>
  );
}
