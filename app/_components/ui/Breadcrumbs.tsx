import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function Breadcrumb() {
  return (
    <Link
      href="/projects"
      className="flex items-center gap-1 w-fit text-white-500/50 hover:text-bluebell-500 hover:-translate-x-1.5 transition-all duration-400"
    >
      <ChevronLeft size={20} strokeWidth={1.5} />
      <span className="font-medium">Back to projects</span>
    </Link>
  );
}
