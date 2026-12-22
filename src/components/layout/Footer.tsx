
import Link from "next/link";
import { GraduationCap, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#08152F] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <GraduationCap size={30} className="text-blue-400" />
            <span className="text-2xl font-extrabold">
              Skillora<span className="text-blue-400">.</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
            Learn new skills, discover your potential and build your future with Skillora.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/catalog" className="hover:text-white">All Courses</Link>
            <Link href="/catalog" className="hover:text-white">Popular Courses</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Teach</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/auth" className="hover:text-white">Become an Instructor</Link>
            <Link href="/auth" className="hover:text-white">Instructor Login</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Get Started</h3>
          <Link href="/auth" className="mt-5 inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300">
            Join Skillora <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-500">
        © 2026 Skillora. All rights reserved.
      </div>
    </footer>
  );
}
