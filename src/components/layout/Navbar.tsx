
import Link from "next/link";
import {
  GraduationCap,
  Search,
  Menu,
  ArrowRight,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-2.5 text-white">
            <GraduationCap size={26} />
          </div>
          <span className="text-2xl font-extrabold text-slate-900">
            Skillora<span className="text-blue-600">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-blue-600">
            Home
          </Link>
          <Link href="/catalog" className="text-sm font-semibold text-slate-600 hover:text-blue-600">
            Explore Courses
          </Link>
          <Link href="/auth" className="text-sm font-semibold text-slate-600 hover:text-blue-600">
            Teach on Skillora
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/catalog" className="hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 sm:block">
            <Search size={20} />
          </Link>
          <Link href="/auth" className="hidden text-sm font-bold text-slate-700 sm:block">
            Log in
          </Link>
          <Link href="/auth" className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
            Get Started <ArrowRight size={16} />
          </Link>
          <button className="rounded-lg p-2 text-slate-700 md:hidden" aria-label="Menu">
            <Menu size={23} />
          </button>
        </div>
      </div>
    </header>
  );
}
